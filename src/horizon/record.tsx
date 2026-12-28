import {
  SiPython,
  SiCplusplus,
  SiTypescript,
  SiReact,
  SiGit,
  SiGithub,
  SiCss,
} from "react-icons/si";

import { Cloud, Code2, GitBranch, Workflow, Braces, Files } from "lucide-react";

function logo(file: string) {
  return <img src={'/images/technologies/' + file} alt="" width="18" height="18" loading="lazy" />
}

export const skillGroups = [
  {
    id: "cloud",
    title: "Cloud & AWS Services",
    description:
      "I build contact flows in Amazon Connect and use Amazon Lex to understand what callers need before routing their calls.",
    icon: <Cloud/>,
    skills: [
      { name: "AWS", icon: logo("aws.svg") },
      { name: "Amazon Connect", icon: logo("Connect-mark.svg") },
      { name: "Amazon Lex", icon: logo("amazon-lex-mark.svg") },
      { name: "AWS Lambda", icon: logo("aws-lambda.svg") },
      { name: "Amazon DynamoDB", icon: logo("dynamodb-mark.svg") },
    ],
  },
  {
    id: "programming",
    title: "Programming & Development",
    description:
      "I write Python functions for AWS Lambda, query relational data with SQL and build interactive interfaces with React and TypeScript.",
    icon: <Code2/>,
    skills: [
      { name: "Python", icon: <SiPython size={18} /> },
      { name: "Java", icon: logo("java-dark.svg") },
      { name: "C++", icon: <SiCplusplus size={18} /> },
      { name: "SQL", icon: logo("mysql.svg") },
      { name: "TypeScript", icon: <SiTypescript size={18} /> },
      { name: "React", icon: <SiReact size={18} /> },
      { name: "HTML", icon: logo("html.svg") },
      { name: "CSS", icon: <SiCss aria-hidden="true" size={18} /> },
    ],
  },
  {
    id: "automation",
    title: "Automation & Enterprise Platforms",
    description:
      "I build business apps in Power Apps and automate how teams handle documents with Power Automate and SharePoint.",
    icon: <Workflow/>,
    skills: [
      { name: "Microsoft Power Platform", icon: logo("power-platform.webp") },
      { name: "Power Apps", icon: logo("power-apps.png") },
      { name: "Power Automate RPA", icon: logo("power-automate.svg") },
      { name: "SharePoint Online", icon: logo("sharepoint.svg") },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    description:
      "I define AWS infrastructure in Terraform and use GitHub Actions to automate builds and deployments.",
    icon: <GitBranch/>,
    skills: [
      { name: "Terraform", icon: logo("terraform-light.svg") },
      { name: "Git", icon: <SiGit size={18} /> },
      { name: "GitHub", icon: <SiGithub size={18} /> },
      { name: "GitHub Actions", icon: logo("githubactions.svg") },
      { name: "CI/CD", icon: <GitBranch size={18} /> },
    ],
  },
];

const technologyIcons = new Map(skillGroups.flatMap(group =>
  group.skills.map(({name, icon}) => [name, icon] as const)
))
technologyIcons.set("JSON", <Braces />)
technologyIcons.set("Workflow Automation", <Workflow />)
technologyIcons.set("Enterprise Workflows", <Workflow />)
technologyIcons.set("Document Management", <Files />)

export function projectIcon(name: string) {
  const key = name === "SharePoint" ? "SharePoint Online"
    : name === "Power Automate" ? "Power Automate RPA" : name
  return technologyIcons.get(key)
}

export const projects = [
  {
    illustration: "voice",
    category: "Cloud engineering",
    title: "Amazon Connect contact centre",
    client: "Connect",
    description:
      "I worked on call flows in Amazon Connect, used Amazon Lex to understand what callers needed and helped configure the cloud infrastructure behind the service.",
    technologies: [
      "Amazon Connect",
      "Amazon Lex",
      "AWS",
      "Terraform",
      "JSON",
      "GitHub Actions",
    ],
  },
  {
    illustration: "records",
    category: "Enterprise software",
    title: "Internal document and records management",
    client: "IRIS",
    description:
      "I helped organise business records in SharePoint and supported the workflows staff use to manage documents in Microsoft Power Platform.",
    technologies: [
      "SharePoint",
      "Microsoft Power Platform",
      "Power Automate",
      "Enterprise Workflows",
    ],
  },
  {
    illustration: "quality",
    category: "Process automation",
    title: "Automated quality documentation",
    client: "AQD",
    description:
      "I used Power Automate and SharePoint to automate parts of the quality documentation process so teams could handle fewer documents by hand.",
    technologies: [
      "Power Automate",
      "SharePoint",
      "Workflow Automation",
      "Document Management",
    ],
  },
];

export const experiences = [
  {
    role: "Associate Software Engineer",
    period: "March 2026 to Present",
    description:
      "Contributing to cloud-based contact centre solutions and enterprise software development, with a focus on reliable integrations and maintainable implementations.",
    technologies: ["Amazon Connect", "AWS", "Amazon Lex", "Terraform", "JSON"],
  },
  {
    role: "Associate DevOps Engineer",
    period: "October 2025 to March 2026",
    description:
      "Worked with DevOps practices and delivery workflows, supporting automation and the deployment of software solutions through CI/CD processes.",
    technologies: ["GitHub Actions", "CI/CD", "AWS", "Terraform"],
  },
  {
    role: "Associate Software Developer",
    period: "May 2024 to October 2025",
    description:
      "Contributed to enterprise applications, document management solutions, and workflow automation using Microsoft technologies.",
    technologies: ["Power Apps", "Power Automate", "SharePoint", "SQL"],
  },
  {
    role: "Graduate Intern",
    period: "July 2023 to April 2024",
    description:
      "Developed foundational experience in software development, enterprise systems, and collaborative delivery while building practical technical skills.",
    technologies: [
      "Software Development",
      "Microsoft Power Platform",
      "SharePoint",
    ],
  },
];

export const education = [
  {
    qualification: "BSc Computer Science and Information Technology",
    institution: "University of KwaZulu-Natal",
    location: "Pietermaritzburg, South Africa",
    from: "2019",
    to: "2023",
    logo: "/images/institutions/ukzn-logo.webp",
  },
  {
    qualification: "National Senior Certificate",
    institution: "Port Shepstone High School",
    location: "Port Shepstone, South Africa",
    from: "2015",
    to: "2019",
    logo: "/images/institutions/port-shepstone-high-school-logo.webp",
  },
];

export const issuers = [
  {
    id: "aws",
    name: "Amazon Web Services",
    logo: "/images/issuers/aws-dark.svg",
    credentials: [
      {
        name: "AWS Certified Developer – Associate",
        category: "Cloud Development",
        image: "/images/certifications/aws-developer-associate.svg",
      },
      {
        name: "AWS Certified Cloud Practitioner",
        category: "Cloud Fundamentals",
        image: "/images/certifications/aws-cloud-practitioner.svg",
      },
    ],
  },
  {
    id: "microsoft",
    name: "Microsoft",
    logo: "/images/issuers/microsoft.svg",
    credentials: [
      {
        name: "Microsoft Power Platform Developer Associate",
        category: "Application Development",
        image: "/images/certifications/power-platform-developer.svg",
      },
      {
        name: "Microsoft Power Platform Fundamentals",
        category: "Power Platform",
        image: "/images/certifications/power-platform-fundamentals.webp",
      },
      {
        name: "Microsoft Power Automate RPA",
        category: "Process Automation",
        image: "/images/certifications/power-automate-rpa.webp",
      },
      {
        name: "Microsoft Azure Fundamentals",
        category: "Cloud Fundamentals",
        image: "/images/certifications/azure-fundamentals.svg",
      },
    ],
  },
  {
    id: "scaled-agile",
    name: "Scaled Agile",
    logo: "/images/issuers/scaled-agilee.webp",
    credentials: [
      {
        name: "SAFe 6 Practitioner",
        category: "Agile Delivery",
        image: "/images/certifications/safe-6-practitioner.webp",
      },
    ],
  },
];
