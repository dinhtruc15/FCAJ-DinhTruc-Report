---
title: "Week 2 Worklog"
date: 2024-01-01
weight: 1
chapter: false
pre: " <b> 1.2. </b> "
---

## Weekly Objectives

**Period:** 12/10/2026 - 16/10/2026

Gain a solid understanding of network connectivity and routing on AWS. Configure Hybrid DNS with Route 53 Resolver, VPC Peering, and AWS Transit Gateway; test connectivity and manage and secure the network.

## Tasks Performed During the Week

| Day | Task Description | Start Date | End Date | Reference Materials |
| --- | --- | --- | --- | --- |
| 2 | **Set up Hybrid DNS (Part 1)**<br>• Learn about Hybrid DNS and Amazon Route 53 Resolver.<br>• Learn about the DNS connectivity architecture between AWS and On-premises.<br>• Prepare the VPC, Subnet, and EC2 Instance network infrastructure. | 12/10/2026 | 12/10/2026 | [Instructional Video](<https://www.youtube.com/watch?v=FGicpWOmMDI&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=45>)<br>[AWS Management Console](<http://ap-southeast-2.console.aws.amazon.com/console/home?useDefaultRegion=true>)<br>[Hybrid DNS](<https://000010.awsfcaj.com/5-setuphyriddns/>) |
| 3 | **Set up Hybrid DNS (Part 2)**<br>• Configure the DNS system and Route 53 Private Hosted Zone.<br>• Create an Inbound Endpoint and an Outbound Endpoint.<br>• Configure Resolver Rules to forward DNS queries.<br>• Test name resolution between AWS and On-premises.<br>• Check the results and clean up resources. | 13/10/2026 | 13/10/2026 | [Instructional Video](<https://www.youtube.com/watch?v=3KwnJsVivOs&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=52>)<br>[Hybrid DNS](<https://000010.awsfcaj.com/>) |
| 4 | **Configure VPC Peering (Part 1)**<br>• Learn how VPC Peering connectivity works.<br>• Create two VPCs and establish a Peering connection.<br>• Create EC2 Instances and configure Security Groups and Network ACLs. | 14/10/2026 | 14/10/2026 | [Instructional Video](<https://www.youtube.com/watch?v=sllYqAECBoM&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=56>)<br>[VPC Peering](<https://000019.awsfcaj.com/>) |
| 5 | **Configure VPC Peering (Part 2)**<br>• Configure the Route Table and Cross-Peer DNS.<br>• Test connectivity between the two VPCs.<br>• Use AWS CloudFormation to automate infrastructure deployment.<br>• Check the results and clean up resources | 15/10/2026 | 15/10/2026 | [Instructional Video](<https://www.youtube.com/watch?v=sllYqAECBoM&list=PLahN4TLWtox2a3vElknwzU_urND8hLn1i&index=56>)<br>[VPC Peering](<https://000019.awsfcaj.com/7-cleanup/>) |
| 6 | **Set up AWS Transit Gateway**<br>• Learn about the architecture and functions of Transit Gateway.<br>• Create a Transit Gateway and VPC Attachments.<br>• Configure Route Tables to route traffic between VPCs.<br>• Test network connectivity, check the results, and clean up resources. | 16/10/2026 | 16/10/2026 | [AWS Transit Gateway](<https://000020.awsfcaj.com/>) |

## Week 2 Learning Outcomes

- Understand how Hybrid DNS connects name resolution between AWS and On-premises, and the roles of Route 53 Private Hosted Zone and Resolver Rules.
- Practice configuring Inbound and Outbound Endpoints and testing name resolution, identifying the components that must work together in the DNS query flow.
- Develop skills in setting up VPC Peering and checking Route Tables, Cross-Peer DNS, Security Groups, and Network ACLs when testing connectivity between two VPCs.
- Understand the roles of Transit Gateway and VPC Attachments in connecting multiple networks, alongside practical routing configuration and traffic checks.
- Gain experience using AWS CloudFormation to deploy infrastructure in the VPC Peering exercise, reviewing network configuration, and removing resources afterward.
