export function ProjectArtwork({ id }) {
  switch (id) {
    case "serverless-cicd":
      return (
        <svg viewBox="0 0 320 160" fill="none" aria-hidden="true">
          <circle cx="70" cy="80" r="36" fill="rgba(255,255,255,0.14)" />
          <circle
            cx="160"
            cy="80"
            r="44"
            fill="rgba(255,140,26,0.28)"
            stroke="#ff8c1a"
            strokeWidth="2"
          />
          <circle cx="250" cy="80" r="36" fill="rgba(255,255,255,0.14)" />
          <path
            d="M106 80H116M204 80H214"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <path
            d="M148 80l8 8 16-18"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "eks-microservices":
      return (
        <svg viewBox="0 0 320 160" fill="none" aria-hidden="true">
          <polygon
            points="160,28 214,58 214,108 160,138 106,108 106,58"
            fill="rgba(255,255,255,0.12)"
            stroke="#38bdf8"
            strokeWidth="2.5"
          />
          <circle
            cx="160"
            cy="83"
            r="22"
            fill="rgba(255,140,26,0.3)"
            stroke="#ff8c1a"
            strokeWidth="2"
          />
          <path
            d="M160 40v21M160 105v21M122 62l19 11M179 93l19 11M198 62l-19 11M141 93l-19 11"
            stroke="#ffffff"
            strokeWidth="2"
          />
        </svg>
      );
    case "terraform-landing-zone":
      return (
        <svg viewBox="0 0 320 160" fill="none" aria-hidden="true">
          <rect
            x="64"
            y="42"
            width="192"
            height="76"
            rx="12"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
          />
          <rect x="82" y="60" width="46" height="40" rx="6" fill="#ff8c1a" />
          <rect
            x="138"
            y="64"
            width="98"
            height="10"
            rx="5"
            fill="rgba(255,255,255,0.65)"
          />
          <rect
            x="138"
            y="84"
            width="70"
            height="10"
            rx="5"
            fill="rgba(255,255,255,0.35)"
          />
        </svg>
      );
    case "finops-tracker":
      return (
        <svg viewBox="0 0 320 160" fill="none" aria-hidden="true">
          <polyline
            points="56,116 106,84 150,98 206,52 264,64"
            stroke="#ff8c1a"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="106" cy="84" r="6" fill="#ffffff" />
          <circle cx="150" cy="98" r="6" fill="#ffffff" />
          <circle cx="206" cy="52" r="6" fill="#ffffff" />
          <circle cx="264" cy="64" r="6" fill="#ffffff" />
        </svg>
      );
    case "argocd-gitops":
      return (
        <svg viewBox="0 0 320 160" fill="none" aria-hidden="true">
          <rect
            x="74"
            y="46"
            width="66"
            height="66"
            rx="10"
            fill="rgba(255,255,255,0.16)"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <rect
            x="180"
            y="46"
            width="66"
            height="66"
            rx="10"
            fill="rgba(255,140,26,0.28)"
            stroke="#ff8c1a"
            strokeWidth="2"
          />
          <path
            d="M142 79h36"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <polygon points="172,72 182,79 172,86" fill="#ffffff" />
        </svg>
      );
    case "devpulse-status":
      return (
        <svg viewBox="0 0 320 160" fill="none" aria-hidden="true">
          <rect
            x="64"
            y="34"
            width="192"
            height="92"
            rx="10"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
          />
          <circle cx="84" cy="52" r="4" fill="#ff5f56" />
          <circle cx="98" cy="52" r="4" fill="#ffbd2e" />
          <circle cx="112" cy="52" r="4" fill="#27c93f" />
          <path
            d="M88 86l18-14-18-14M116 94h36"
            stroke="#ff8c1a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
