(function () {
  "use strict";

  if (window.FCJSidebarCollapse) {
    window.FCJSidebarCollapse.init();
    return;
  }

  var script = document.currentScript;
  var siteBase = script ? script.getAttribute("data-site-base") : "/";
  var language = script ? script.getAttribute("data-language") : document.documentElement.lang;
  var storageKey = "fcj.sidebar.v1:" + siteBase + ":" + language;
  var routeKey = storageKey + ":route";
  var route = window.location.pathname;
  var state = { branches: {}, lastPath: null };
  var lastPath;
  var items = [];
  var boundTree;
  var initialized = false;
  var vietnamese = language === "vi";

  try {
    var saved = JSON.parse(window.localStorage.getItem(storageKey));
    if (saved && saved.branches && typeof saved.branches === "object" && !Array.isArray(saved.branches)) {
      state = saved;
    }
  } catch (error) {
    // Storage is optional; toggles still work in this document.
  }
  lastPath = state.lastPath;
  try {
    lastPath = window.sessionStorage.getItem(routeKey) || lastPath;
    window.sessionStorage.setItem(routeKey, route);
  } catch (error) {
    // The localStorage route is the fallback when sessionStorage is unavailable.
  }
  var newRoute = lastPath !== route;

  function persist() {
    state.lastPath = route;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      // Disabled storage or a full quota must not break navigation.
    }
  }

  function updateScrollbar() {
    if (window.jQuery && window.jQuery.fn.perfectScrollbar) {
      var scrollable = window.jQuery("#sidebar .highlightable");
      if (scrollable.data("psId")) scrollable.perfectScrollbar("update");
    }
  }

  function setOpen(item, open) {
    item.list.hidden = !open;
    item.button.setAttribute("aria-expanded", String(open));
    item.button.setAttribute("aria-label", (vietnamese
      ? (open ? "Thu gọn " : "Mở rộng ")
      : (open ? "Collapse " : "Expand ")) + item.title);
    item.icon.className = "fas " + (open ? "fa-chevron-down" : "fa-chevron-right");
  }

  function child(element, selector) {
    return Array.prototype.find.call(element.children, function (node) {
      return node.matches(selector);
    });
  }

  function init() {
    var tree = document.querySelector("#sidebar ul.topics");
    if (!tree) {
      document.documentElement.classList.remove("fcj-sidebar-pending");
      return;
    }
    tree.querySelectorAll("li[data-nav-id]").forEach(function (node, index) {
      var list = child(node, "ul");
      var link = child(node, "a");
      if (!list || !link || !child(list, "li")) return;
      if (items.some(function (item) { return item.node === node; })) return;

      var button = child(node, "button.fcj-sidebar-toggle");
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.className = "fcj-sidebar-toggle";
        node.insertBefore(button, list);
      }
      var icon = button.querySelector("i");
      if (!icon) {
        icon = document.createElement("i");
        icon.setAttribute("aria-hidden", "true");
        button.appendChild(icon);
      }
      if (!list.id) list.id = "fcj-sidebar-children-" + index;
      list.classList.add("fcj-sidebar-children");
      node.classList.add("fcj-has-children");
      button.setAttribute("aria-controls", list.id);
      var item = {
        node: node, list: list, button: button, icon: icon,
        key: node.getAttribute("data-nav-id"),
        title: (link.textContent || "").replace(/\s+/g, " ").trim()
      };
      items.push(item);
      var onPath = node.classList.contains("parent") || node.classList.contains("active");
      var stored = state.branches[item.key];
      var open = typeof stored === "boolean" ? stored : onPath;
      if (!initialized && newRoute && onPath) open = true;
      setOpen(item, open);
      state.branches[item.key] = open;
    });

    if (boundTree !== tree) {
      tree.addEventListener("click", function (event) {
        var button = event.target.closest("button.fcj-sidebar-toggle");
        if (!button || !tree.contains(button)) return;
        var item = items.find(function (entry) { return entry.button === button; });
        if (!item) return;
        var open = button.getAttribute("aria-expanded") !== "true";
        setOpen(item, open);
        state.branches[item.key] = open;
        persist();
        updateScrollbar();
      });
      boundTree = tree;
    }
    initialized = true;
    persist();
    document.documentElement.classList.remove("fcj-sidebar-pending");
    updateScrollbar();
  }

  window.FCJSidebarCollapse = { init: init };
  init();
  if (window.jQuery) window.jQuery(updateScrollbar);
  window.addEventListener("pageshow", function (event) {
    if (!event.persisted) return;
    // Returning from another URL restores visibility of the destination branch.
    items.forEach(function (item) {
      if (item.node.classList.contains("parent") || item.node.classList.contains("active")) {
        setOpen(item, true);
        state.branches[item.key] = true;
      }
    });
    try { window.sessionStorage.setItem(routeKey, route); } catch (error) {}
    persist();
    updateScrollbar();
  });
})();
