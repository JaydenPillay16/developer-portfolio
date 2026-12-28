import { TechnologyLogo } from './TechnologyLogo'

import type { ReactNode } from "react";

import {
  SiPython,
  SiCplusplus,
  SiTypescript,
  SiReact,
  SiGit,
  SiGithub,
  SiCss,
} from "@icons-pack/react-simple-icons";

import { Cloud, Code2, GitBranch, Workflow, Braces, Files } from "lucide-react";

type Skill = {
  name: string;
  icon: ReactNode;
  description: string;
  context?: string;
};

type SkillGroup = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "cloud",
    title: "Cloud & AWS Services",
    subtitle: "Cloud solutions and serverless foundations",
    description:
      "I build contact flows in Amazon Connect and use Amazon Lex to understand what callers need before routing their calls.",
    icon: <Cloud aria-hidden="true" strokeWidth={1.5} />,
    skills: [
      {
        name: "AWS",
        icon: <TechnologyLogo src="/images/technologies/aws.svg" alt="AWS" />,
        description:
          "Working with AWS services to build and support cloud-based solutions.",
      },
      {
        name: "Amazon Connect",
        icon: (
          <TechnologyLogo
            src="/images/technologies/Connect-mark.svg"
            alt="Amazon Connect"
          />
        ),
        description:
          "Contributing to cloud contact centre solutions, including contact flow development.",
        context: "Professional experience",
      },
      {
        name: "Amazon Lex",
        icon: (
          <TechnologyLogo
            src="/images/technologies/amazon-lex-mark.svg"
            alt="Amazon Lex"
          />
        ),
        description:
          "Building conversational AI chatbots and integrating natural language understanding into Amazon Connect contact centre solutions.",
      },
      {
        name: "AWS Lambda",
        icon: (
          <TechnologyLogo
            src="/images/technologies/aws-lambda.svg"
            alt="AWS Lambda"
          />
        ),
        description:
          "Using serverless functions to run application logic and automation.",
      },
      {
        name: "Amazon DynamoDB",
        icon: (
          <TechnologyLogo
            src="/images/technologies/dynamodb-mark.svg"
            alt="Amazon DynamoDB"
          />
        ),
        description:
          "Using a NoSQL database to store and query application data.",
      },
    ],
  },
  {
    id: "programming",
    title: "Programming & Development",
    subtitle: "Languages, interfaces and applications",
    description:
      "I write Python functions for AWS Lambda, query relational data with SQL and build interactive interfaces with React and TypeScript.",
    icon: <Code2 aria-hidden="true" strokeWidth={1.5} />,
    skills: [
      {
        name: "Python",
        icon: <SiPython size={18} />,
        description:
          "Writing scripts and application logic, including AWS Lambda functions.",
      },
      {
        name: "Java",
        icon: (
          <TechnologyLogo src="/images/technologies/java-dark.svg" alt="Java" />
        ),
        description:
          "Applying object-oriented programming fundamentals and application development concepts.",
      },
      {
        name: "C++",
        icon: <SiCplusplus size={18} />,
        description:
          "Working with a compiled language and core programming concepts.",
      },
      {
        name: "SQL",
        icon: (
          <TechnologyLogo
            src="/images/technologies/mysql.svg"
            alt="MySQL and SQL"
          />
        ),
        description: "Querying and working with structured relational data.",
      },
      {
        name: "TypeScript",
        icon: <SiTypescript size={18} />,
        description:
          "Building typed JavaScript applications with clearer data contracts.",
      },
      {
        name: "React",
        icon: <SiReact size={18} />,
        description:
          "Building reusable components and interactive user interfaces.",
      },
      {
        name: "HTML",
        icon: (
          <TechnologyLogo src="/images/technologies/html.svg" alt="HTML5" />
        ),
        description: "Structuring accessible, semantic web content.",
      },
      {
        name: "CSS",
        icon: <SiCss aria-hidden="true" size={18} />,
        description:
          "Creating responsive layouts, visual styling, and interface details.",
      },
    ],
  },
  {
    id: "automation",
    title: "Automation & Enterprise Platforms",
    subtitle: "Business process automation and collaboration",
    description:
      "I build business apps in Power Apps and automate how teams handle documents with Power Automate and SharePoint.",
    icon: <Workflow aria-hidden="true" strokeWidth={1.5} />,
    skills: [
      {
        name: "Microsoft Power Platform",
        icon: (
          <TechnologyLogo
            src="/images/technologies/power-platform.webp"
            alt="Microsoft Power Platform"
          />
        ),
        description:
          "Developing business solutions with Microsoft's low-code platform.",
      },
      {
        name: "Power Apps",
        icon: (
          <TechnologyLogo
            src="/images/technologies/power-apps.png"
            alt="Microsoft Power Apps"
          />
        ),
        description:
          "Building low-code business applications and data-driven user interfaces.",
      },
      {
        name: "Power Automate RPA",
        icon: (
          <TechnologyLogo
            src="/images/technologies/power-automate.svg"
            alt="Microsoft Power Automate"
          />
        ),
        description:
          "Automating repetitive tasks and supporting business process workflows.",
      },
      {
        name: "SharePoint Online",
        icon: (
          <TechnologyLogo
            src="/images/technologies/sharepoint.svg"
            alt="Microsoft SharePoint"
          />
        ),
        description:
          "Working with SharePoint-based solutions, lists, and enterprise document workflows.",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    subtitle: "Version control, automation and repeatable delivery",
    description:
      "I define AWS infrastructure in Terraform and use GitHub Actions to automate builds and deployments.",
    icon: <GitBranch aria-hidden="true" strokeWidth={1.5} />,
    skills: [
      {
        name: "Terraform",
        icon: (
          <TechnologyLogo
            src="/images/technologies/terraform-light.svg"
            alt="Terraform"
          />
        ),
        description:
          "Managing infrastructure as code to provision and configure AWS resources consistently and efficiently.",
      },
      {
        name: "Git",
        icon: <SiGit size={18} />,
        description: "Managing code changes through version control.",
      },
      {
        name: "GitHub",
        icon: <SiGithub size={18} />,
        description:
          "Hosting repositories and collaborating on software projects.",
      },
      {
        name: "GitHub Actions",
        icon: (
          <TechnologyLogo
            src="/images/technologies/githubactions.svg"
            alt="GitHub Actions"
          />
        ),
        description:
          "Working with automated workflows for build and delivery pipelines.",
      },
      {
        name: "CI/CD",
        icon: <GitBranch size={18} />,
        description:
          "Applying continuous integration and delivery practices to software changes.",
      },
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
    featured: true,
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
    company: "NTT DATA",
    period: "March 2026 to Present",
    location: "Bryanston, South Africa",
    description:
      "Contributing to cloud-based contact centre solutions and enterprise software development, with a focus on reliable integrations and maintainable implementations.",
    technologies: ["Amazon Connect", "AWS", "Amazon Lex", "Terraform", "JSON"],
    current: true,
  },
  {
    role: "Associate DevOps Engineer",
    company: "NTT DATA",
    period: "October 2025 to March 2026",
    location: "Bryanston, South Africa",
    description:
      "Worked with DevOps practices and delivery workflows, supporting automation and the deployment of software solutions through CI/CD processes.",
    technologies: ["GitHub Actions", "CI/CD", "AWS", "Terraform"],
    current: false,
  },
  {
    role: "Associate Software Developer",
    company: "NTT DATA",
    period: "May 2024 to October 2025",
    location: "Bryanston, South Africa",
    description:
      "Contributed to enterprise applications, document management solutions, and workflow automation using Microsoft technologies.",
    technologies: ["Power Apps", "Power Automate", "SharePoint", "SQL"],
    current: false,
  },
  {
    role: "Graduate Intern",
    company: "NTT DATA",
    period: "July 2023 to April 2024",
    location: "South Africa",
    description:
      "Developed foundational experience in software development, enterprise systems, and collaborative delivery while building practical technical skills.",
    technologies: [
      "Software Development",
      "Microsoft Power Platform",
      "SharePoint",
    ],
    current: false,
  },
];

export const education = [
  {
    qualification: "BSc Computer Science and Information Technology",
    level: "Undergraduate qualification",
    institution: "University of KwaZulu-Natal",
    location: "Pietermaritzburg, South Africa",
    from: "2019",
    to: "2023",
    status: "Graduated",
    description:
      "Graduated with a Bachelor of Science in Computer Science and Information Technology, building a foundation in software development, programming, and information technology.",
    logo: "/images/institutions/ukzn-logo.webp",
    logoFallback: "UKZN",
    subjectLabel: "Academic focus",
    subjects: [
      "Computer Science",
      "Software Development",
      "Information Technology",
    ],
  },
  {
    qualification: "National Senior Certificate",
    level: "Secondary education",
    institution: "Port Shepstone High School",
    location: "Port Shepstone, South Africa",
    from: "2015",
    to: "2019",
    status: "Completed",
    description:
      "Completed Grade 12 and earned my National Senior Certificate, marking an important step in my education.",
    logo: "/images/institutions/port-shepstone-high-school-logo.webp",
    logoFallback: "PSHS",
    subjectLabel: "Subjects",
    subjects: [
      "Mathematics",
      "Physical Sciences",
      "Accounting",
      "Life Sciences",
      "English HL",
      "Afrikaans FAL",
      "Life Orientation",
    ],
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
