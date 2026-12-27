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

import { Cloud, Code2, GitBranch, Workflow } from "lucide-react";

type Skill = {
  name: string;
  icon: ReactNode;
  iconColor: string;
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
      "Building cloud-based solutions and exploring AWS services for automation, application integration, and contact centre experiences.",
    icon: <Cloud aria-hidden="true" className="size-5" strokeWidth={1.5} />,
    skills: [
      {
        name: "AWS",
        icon: <TechnologyLogo src="/images/technologies/aws.svg" alt="AWS" />,
        iconColor: "text-orange-400",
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
        iconColor: "text-sky-300",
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
        iconColor: "text-orange-400",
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
        iconColor: "text-orange-300",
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
        iconColor: "text-blue-300",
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
      "A development foundation spanning programming languages, database queries, and modern frontend development.",
    icon: <Code2 aria-hidden="true" className="size-5" strokeWidth={1.5} />,
    skills: [
      {
        name: "Python",
        icon: <SiPython size={18} />,
        iconColor: "text-yellow-300",
        description:
          "Writing scripts and application logic, including AWS Lambda functions.",
      },
      {
        name: "Java",
        icon: (
          <TechnologyLogo src="/images/technologies/java-dark.svg" alt="Java" />
        ),
        iconColor: "text-orange-300",
        description:
          "Applying object-oriented programming fundamentals and application development concepts.",
      },
      {
        name: "C++",
        icon: <SiCplusplus size={18} />,
        iconColor: "text-blue-300",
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
        iconColor: "text-sky-300",
        description: "Querying and working with structured relational data.",
      },
      {
        name: "TypeScript",
        icon: <SiTypescript size={18} />,
        iconColor: "text-blue-400",
        description:
          "Building typed JavaScript applications with clearer data contracts.",
      },
      {
        name: "React",
        icon: <SiReact size={18} />,
        iconColor: "text-cyan-300",
        description:
          "Building reusable components and interactive user interfaces.",
      },
      {
        name: "HTML",
        icon: (
          <TechnologyLogo src="/images/technologies/html.svg" alt="HTML5" />
        ),
        iconColor: "text-orange-400",
        description: "Structuring accessible, semantic web content.",
      },
      {
        name: "CSS",
        icon: <SiCss aria-hidden="true" size={18} />,
        iconColor: "text-blue-300",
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
      "Using enterprise platforms to streamline processes, automate repetitive work, and support document-driven business workflows.",
    icon: <Workflow aria-hidden="true" className="size-5" strokeWidth={1.5} />,
    skills: [
      {
        name: "Microsoft Power Platform",
        icon: (
          <TechnologyLogo
            src="/images/technologies/power-platform.webp"
            alt="Microsoft Power Platform"
          />
        ),
        iconColor: "text-yellow-300",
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
        iconColor: "text-purple-300",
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
        iconColor: "text-emerald-300",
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
        iconColor: "text-sky-300",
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
      "Supporting collaborative development and deployment workflows, with experience in infrastructure as code and CI/CD practices.",
    icon: <GitBranch aria-hidden="true" className="size-5" strokeWidth={1.5} />,
    skills: [
      {
        name: "Terraform",
        icon: (
          <TechnologyLogo
            src="/images/technologies/terraform-light.svg"
            alt="Terraform"
          />
        ),
        iconColor: "text-purple-400",
        description:
          "Managing infrastructure as code to provision and configure AWS resources consistently and efficiently.",
      },
      {
        name: "Git",
        icon: <SiGit size={18} />,
        iconColor: "text-orange-400",
        description: "Managing code changes through version control.",
      },
      {
        name: "GitHub",
        icon: <SiGithub size={18} />,
        iconColor: "text-slate-100",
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
        iconColor: "text-blue-300",
        description:
          "Working with automated workflows for build and delivery pipelines.",
      },
      {
        name: "CI/CD",
        icon: <GitBranch size={18} />,
        iconColor: "text-blue-300",
        description:
          "Applying continuous integration and delivery practices to software changes.",
      },
    ],
  },
];

export const projects = [
  {
    category: "Cloud engineering",
    title: "Amazon Connect Contact Centre Solution",
    client: "ABSA Group",
    description:
      "I contribute to contact flows, conversational experiences, and infrastructure configuration for ABSA Group’s cloud contact centre.",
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
    category: "Enterprise software",
    title: "Internal Document & Records Management System",
    client: "IRIS",
    description:
      "I supported the organisation of business records and the digital document workflows used to manage them.",
    technologies: [
      "SharePoint",
      "Microsoft Power Platform",
      "Power Automate",
      "Enterprise Workflows",
    ],
  },
  {
    category: "Process automation",
    title: "Automated Quality Documentation",
    client: "AQD",
    description:
      "I worked on automating quality documentation workflows to reduce manual document handling.",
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
    logoSize: "h-9 w-14",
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
    logoSize: "size-8",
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
    logoSize: "size-9",
    credentials: [
      {
        name: "SAFe 6 Practitioner",
        category: "Agile Delivery",
        image: "/images/certifications/safe-6-practitioner.webp",
      },
    ],
  },
];
