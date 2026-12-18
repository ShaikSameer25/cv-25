import { ConstellationCanvas } from "./ConstellationCanvas";
import { DownloadIcon } from "./Icons";

export function Hero({ theme }) {
  return (
    <header id="home" className="section hero-section">
      <ConstellationCanvas theme={theme} />

      <div className="container hero-grid">
        <div className="hero-visual reveal">
          <svg
            className="hero-illustration"
            viewBox="0 0 520 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Developer working on cloud architecture at a laptop"
          >
            {/* Organic backdrop shape */}
            <path
              d="M74 316C45 276 58 214 98 182C136 151 158 102 222 86C296 67 372 110 412 172C450 232 478 286 436 320H74V316Z"
              fill="#171625"
            />
            <path
              d="M96 196C155 170 218 205 268 242"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M128 148C194 128 248 164 294 214"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Speech Bubble */}
            <rect x="78" y="84" width="84" height="36" rx="10" fill="#ffffff" />
            <polygon points="104,120 116,120 100,134" fill="#ffffff" />
            <circle cx="102" cy="102" r="4" fill="#ff8c1a" />
            <circle cx="120" cy="102" r="4" fill="#4b1d7d" />
            <circle cx="138" cy="102" r="4" fill="#ff8c1a" />

            {/* Cloud Icon Floating */}
            <path
              d="M366 94H424C434 94 442 86 442 76C442 66.5 434.5 59 425 58.5C421.5 45.5 409.5 36 395 36C378 36 364 49.5 364 66.5C364 67.5 364 68.5 364.2 69.5C356 71.5 350 79 350 88C350 91.5 357 94 366 94Z"
              fill="rgba(255,255,255,0.16)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2"
            />

            {/* Plant / Leaves on left */}
            <path
              d="M92 316C74 282 54 268 58 244C62 224 88 228 96 254C102 274 102 296 100 316H92Z"
              fill="#7c73b8"
            />
            <path
              d="M104 316C108 280 128 258 144 264C158 270 144 298 118 316H104Z"
              fill="#9a91d4"
            />

            {/* Desk Lamp */}
            <path d="M126 226L144 202L166 218L148 242Z" fill="#1e88e5" />
            <path
              d="M150 238L164 274L142 316"
              stroke="#807a9c"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Person Torso & Head */}
            <path
              d="M268 214C268 202 279 194 294 194H342C360 194 374 208 376 226L384 316H256L268 214Z"
              fill="#ff5a3c"
            />
            {/* Neck & Head */}
            <rect x="309" y="172" width="22" height="26" rx="10" fill="#f7c5a8" />
            <ellipse cx="318" cy="148" rx="28" ry="34" fill="#f7c5a8" />
            {/* Hair */}
            <path
              d="M290 144C288 120 306 104 328 106C346 108 352 124 348 142C342 132 332 126 318 128C304 130 296 138 290 144Z"
              fill="#2c243b"
            />

            {/* Laptop */}
            <polygon
              points="154,234 252,234 270,316 172,316"
              fill="#38bdf8"
              stroke="#0284c7"
              strokeWidth="3"
            />
            <rect x="170" y="310" width="142" height="8" rx="4" fill="#64748b" />
            {/* Hands */}
            <ellipse cx="290" cy="308" rx="16" ry="9" fill="#f7c5a8" />
            <ellipse cx="348" cy="306" rx="15" ry="9" fill="#f7c5a8" />

            {/* Desk Line */}
            <line
              x1="48"
              y1="318"
              x2="472"
              y2="318"
              stroke="#38bdf8"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="hero-content reveal">
          <p className="hero-greeting">
            Hi there, I&rsquo;m{" "}
            <span className="accent">Shaik Mohammed Sameer.</span>
          </p>
          <h1 className="hero-title">A Cloud Engineer.</h1>
          <p className="hero-description">
            I&rsquo;m a Cloud Engineer passionate about building scalable,
            secure, and resilient cloud solutions. From architecting automated
            AWS infrastructure with Terraform to crafting CI/CD pipelines and
            modern web applications, I thrive on turning complex engineering
            challenges into reliable systems.
          </p>
          <div className="hero-actions">
            <a href="/assets/cv1.pdf" download="cv1.pdf" className="btn-pill">
              <span className="btn-pill-text">Download CV</span>
              <span className="btn-pill-icon" aria-hidden="true">
                <DownloadIcon />
              </span>
            </a>
            <a href="#projects" className="btn-outline">
              View Projects
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
