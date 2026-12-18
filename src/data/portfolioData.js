export const NAV_ITEMS = [
  { id: "home", label: "Home", tooltip: "Home", href: "#home" },
  { id: "about", label: "About Me", tooltip: "About", href: "#about" },
  { id: "timeline", label: "Experience Timeline", tooltip: "Timeline", href: "#timeline" },
  { id: "projects", label: "Projects", tooltip: "Projects", href: "#projects" },
  { id: "blogs", label: "Blogs", tooltip: "Blogs", href: "#blogs" },
  { id: "contact", label: "Contact", tooltip: "Contact", href: "#contact" },
];

export const STATS = [
  {
    number: "30+",
    label: "PROJECTS COMPLETED",
  },
  {
    number: "5+",
    label: "FREELANCE CLIENTS HELPED IN CLOUD MIGRATION & OPTIMIZATION",
  },
  {
    number: "99.9%",
    label: "UPTIME DELIVERED ACROSS PRODUCTION PIPELINES",
  },
];

export const TIMELINE_ITEMS = [
  {
    id: "edu-btech",
    type: "education",
    badge: "2023 – 2027",
    title: "BTech Computer Science with AI & DS",
    description:
      "Pursuing Bachelor of Technology in Computer Science specializing in Artificial Intelligence and Data Science, building strong foundations in programming, algorithms, and intelligent systems.",
  },
  {
    id: "exp-web",
    type: "work",
    badge: "2025",
    title: "Web Development",
    description:
      "Designed and built responsive, modern web interfaces and interactive applications using HTML5, CSS3, and JavaScript with clean UI/UX and mobile-first layouts.",
  },
  {
    id: "exp-cloud",
    type: "work",
    badge: "2026 – Present",
    title: "Cloud Department",
    description:
      "Working with Linux administration and computer networking alongside core AWS cloud services including Amazon S3 storage and Amazon EC2 compute infrastructure.",
  },
];

export const PROJECT_FILTERS = [
  { key: "all", label: "All" },
  { key: "cloud", label: "Cloud & AWS" },
  { key: "devops", label: "DevOps & CI/CD" },
  { key: "web", label: "Full-Stack Web" },
];

export const PROJECTS = [
  {
    id: "serverless-cicd",
    bannerClass: "banner-1",
    categories: ["devops", "cloud"],
    tag: "CI/CD • AWS",
    title: "Serverless CI/CD Pipeline on AWS",
    shortDesc: "Automated build, test, and S3/CloudFront deployment pipeline.",
    tech: ["GitHub Actions", "AWS S3", "Terraform"],
    backBadge: "Cloud & DevOps",
    backDesc:
      "Zero-downtime deployment workflow using GitHub Actions, OIDC IAM roles, Terraform infrastructure provisioning, and CloudFront cache invalidation.",
    githubUrl: "https://github.com",
    demoUrl: "https://aws.amazon.com",
    ariaLabelGithub: "GitHub Code for Serverless CI/CD Pipeline",
    ariaLabelDemo: "Live Demo for Serverless CI/CD Pipeline",
  },
  {
    id: "eks-microservices",
    bannerClass: "banner-2",
    categories: ["cloud", "devops"],
    tag: "Kubernetes",
    title: "EKS Microservices Platform",
    shortDesc: "Production Kubernetes cluster with Helm, Ingress & autoscaling.",
    tech: ["Amazon EKS", "Docker", "Prometheus"],
    backBadge: "Kubernetes & Observability",
    backDesc:
      "Multi-AZ Amazon EKS architecture provisioned via Terraform, featuring Horizontal Pod Autoscaling, NGINX Ingress, and Grafana telemetry dashboards.",
    githubUrl: "https://github.com",
    demoUrl: "https://kubernetes.io",
    ariaLabelGithub: "GitHub Code for EKS Microservices Platform",
    ariaLabelDemo: "Live Demo for EKS Microservices Platform",
  },
  {
    id: "terraform-landing-zone",
    bannerClass: "banner-3",
    categories: ["cloud"],
    tag: "IaC • Security",
    title: "Terraform AWS Landing Zone",
    shortDesc: "Reusable VPC, IAM, and GuardDuty security baseline modules.",
    tech: ["Terraform", "AWS VPC", "Checkov"],
    backBadge: "Infrastructure as Code",
    backDesc:
      "Modular IaC blueprint provisioning isolated public/private subnets, NAT gateways, KMS encryption, and automated policy-as-code security scans.",
    githubUrl: "https://github.com",
    demoUrl: "https://developer.hashicorp.com/terraform",
    ariaLabelGithub: "GitHub Code for Terraform AWS Landing Zone",
    ariaLabelDemo: "Live Demo for Terraform AWS Landing Zone",
  },
  {
    id: "finops-tracker",
    bannerClass: "banner-4",
    categories: ["web", "cloud"],
    tag: "FinOps • Web",
    title: "Cloud Cost & FinOps Tracker",
    shortDesc: "Real-time AWS billing insights and idle resource detector app.",
    tech: ["React", "AWS Lambda", "DynamoDB"],
    backBadge: "Full-Stack Cloud App",
    backDesc:
      "Full-stack dashboard querying AWS Cost Explorer APIs to surface unattached EBS volumes, right-sizing recommendations, and daily spend anomaly alerts.",
    githubUrl: "https://github.com",
    demoUrl: "https://react.dev",
    ariaLabelGithub: "GitHub Code for Cloud Cost Tracker",
    ariaLabelDemo: "Live Demo for Cloud Cost Tracker",
  },
  {
    id: "argocd-gitops",
    bannerClass: "banner-5",
    categories: ["devops"],
    tag: "GitOps",
    title: "ArgoCD GitOps Sync Engine",
    shortDesc: "Declarative multi-cluster deployment & instant rollback workflow.",
    tech: ["ArgoCD", "Helm", "Kustomize"],
    backBadge: "GitOps Automation",
    backDesc:
      "Git-driven Kubernetes delivery pipeline supporting dev, staging, and prod overlays with Slack webhook alerts and automated drift remediation.",
    githubUrl: "https://github.com",
    demoUrl: "https://argo-cd.readthedocs.io",
    ariaLabelGithub: "GitHub Code for ArgoCD GitOps Sync Engine",
    ariaLabelDemo: "Live Demo for ArgoCD GitOps Sync Engine",
  },
  {
    id: "devpulse-status",
    bannerClass: "banner-6",
    categories: ["web"],
    tag: "Full-Stack",
    title: "DevPulse Status & Incident Hub",
    shortDesc: "Real-time uptime monitor with WebSockets & incident timeline.",
    tech: ["TypeScript", "Node.js", "PostgreSQL"],
    backBadge: "Web Application",
    backDesc:
      "Lightweight service health dashboard checking HTTP endpoints every 30s, tracking p95 latency, and broadcasting status updates via WebSockets.",
    githubUrl: "https://github.com",
    demoUrl: "https://nodejs.org",
    ariaLabelGithub: "GitHub Code for DevPulse Status Hub",
    ariaLabelDemo: "Live Demo for DevPulse Status Hub",
  },
];

export const BLOG_POSTS = [
  {
    id: 0,
    thumbClass: "thumb-1",
    meta: "Architecture • 5 min read",
    title: "Building a Full-Stack Web App: Frontend + Cloud Backend",
    excerpt: "How to pair a static edge-cached SPA with serverless APIs and DynamoDB.",
    paragraphs: [
      "Modern full-stack cloud applications benefit greatly from decoupling static edge assets from elastic backend compute. Hosting your compiled frontend on Amazon S3 behind CloudFront delivers sub-50ms global latency while keeping infrastructure maintenance near zero.",
      "For the API tier, pairing API Gateway with AWS Lambda and DynamoDB lets your backend scale automatically from zero to thousands of concurrent requests. Using Infrastructure as Code (Terraform) ensures every route, IAM permission, and table index is reproducible across dev and production.",
    ],
  },
  {
    id: 1,
    thumbClass: "thumb-2",
    meta: "Cloud Trends • 4 min read",
    title: "Staying Updated with the Latest Cloud & DevOps Trends",
    excerpt: "Curated engineering newsletters, CNCF radar updates, and hands-on lab habits.",
    paragraphs: [
      "The cloud-native ecosystem evolves quickly, so filtering signal from noise is essential. Follow the CNCF Cloud Native Landscape updates, AWS What's New release notes, and weekly engineering digests to track patterns like eBPF observability, OpenTelemetry, and FinOps automation.",
      "The best way to internalize new tools is a weekly 60-minute sandbox habit: spin up a disposable environment with Terraform, test one new feature, document your findings, and tear the stack down cleanly.",
    ],
  },
  {
    id: 2,
    thumbClass: "thumb-3",
    meta: "Security • 6 min read",
    title: "Best Practices for Securing Your Cloud Infrastructure",
    excerpt: "Least-privilege IAM, private VPC endpoints, and secrets rotation checklists.",
    paragraphs: [
      "Cloud security starts with identity. Enforce least-privilege IAM policies, replace static access keys with short-lived OIDC tokens, and enable MFA across all root and administrative accounts.",
      "At the network and data layers, keep workloads inside private subnets, route AWS service traffic over VPC Endpoints, encrypt S3 buckets and EBS volumes with KMS, and automate compliance checks in CI using tools like Checkov and tfsec.",
    ],
  },
  {
    id: 3,
    thumbClass: "thumb-4",
    meta: "AWS Basics • 7 min read",
    title: "Getting Started with AWS: A Beginner's Guide",
    excerpt: "Core services every cloud engineer should master first: IAM, VPC, EC2, and S3.",
    paragraphs: [
      "If you are starting your AWS journey, focus on four foundational building blocks before diving into specialized services: IAM for identity and access, VPC for networking, S3 for durable object storage, and EC2 or Lambda for compute.",
      "Always configure billing alarms in CloudWatch on day one, tag every resource by environment and owner, and practice building the same three-tier architecture both in the Console and in Terraform.",
    ],
  },
  {
    id: 4,
    thumbClass: "thumb-5",
    meta: "CI/CD • 5 min read",
    title: "CI/CD with GitHub Actions & AWS: Automate Deployments",
    excerpt: "Eliminate long-lived AWS keys using OpenID Connect (OIDC) federation.",
    paragraphs: [
      "Hardcoding IAM user credentials inside repository secrets creates unnecessary risk. By configuring an AWS IAM OIDC Identity Provider for GitHub Actions, your workflows request short-lived STS tokens scoped strictly to a specific branch or environment.",
      "Combine OIDC authentication with automated linting, unit tests, Terraform plan previews on pull requests, and environment approval gates for production releases.",
    ],
  },
  {
    id: 5,
    thumbClass: "thumb-6",
    meta: "Containers • 5 min read",
    title: "Docker vs Kubernetes: What's the Difference?",
    excerpt: "When a single container runtime is enough and when orchestration pays off.",
    paragraphs: [
      "Docker packages an application and its runtime dependencies into a portable container image and runs containers on a single host. Kubernetes orchestrates hundreds or thousands of containers across a cluster of machines.",
      "If you are running a small stateless API or side project, managed single-container services or ECS Fargate keep operations simple. Choose Kubernetes when you need multi-service scheduling, custom autoscaling, self-healing rollouts, and portable cloud-agnostic abstractions.",
    ],
  },
];

export const CONTACT_INFO = [
  { id: "location", label: "Location", value: "Bangalore, India" },
  { id: "email", label: "Email", value: "shaikmohammedsameer25@gmail.com" },
  { id: "education", label: "Education", value: "BTech CSE (AI & DS)" },
  { id: "phone", label: "Phone", value: "9392965047" },
  { id: "languages", label: "Languages", value: "English, Hindi, Telugu" },
];

export const SOCIAL_LINKS = [
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  { id: "twitter", label: "Twitter", href: "https://twitter.com" },
  { id: "github", label: "GitHub", href: "https://github.com" },
  { id: "youtube", label: "YouTube", href: "https://youtube.com" },
];
