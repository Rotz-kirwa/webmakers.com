import type { ReactNode } from "react";

type BrandItem = {
  name: string;
  renderMark: (keySuffix: string) => ReactNode;
};

const TECH_BRANDS: BrandItem[] = [
  {
    name: "Google",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M21.8 12.23c0-.72-.06-1.4-.19-2.05H12v3.88h5.5c-.24 1.26-.96 2.33-2.04 3.05v2.53h3.3c1.93-1.78 3.04-4.4 3.04-7.41Z"
        />
        <path
          fill="#34A853"
          d="M12 22.2c2.76 0 5.07-.91 6.76-2.56l-3.3-2.53c-.91.61-2.08.98-3.46.98-2.66 0-4.92-1.8-5.73-4.21H2.86v2.61A10.2 10.2 0 0 0 12 22.2Z"
        />
        <path
          fill="#FBBC05"
          d="M6.27 13.88A6.13 6.13 0 0 1 5.95 12c0-.65.11-1.29.32-1.88V7.51H2.86A10.2 10.2 0 0 0 1.8 12c0 1.65.4 3.21 1.06 4.49l3.41-2.61Z"
        />
        <path
          fill="#EA4335"
          d="M12 5.91c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.86 14.75 1.8 12 1.8A10.2 10.2 0 0 0 2.86 7.51l3.41 2.61C7.08 7.71 9.34 5.91 12 5.91Z"
        />
      </svg>
    ),
  },
  {
    name: "Stripe",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#635BFF" />
        <path
          fill="#fff"
          d="M11.3 9.2c0-.66.54-.92 1.44-.92 1.28 0 2.9.39 4.18 1.08V5.95A11.1 11.1 0 0 0 12.74 5C9.46 5 7.3 6.71 7.3 9.57c0 4.46 6.14 3.74 6.14 5.66 0 .78-.68 1.03-1.62 1.03-1.4 0-3.2-.58-4.62-1.36v3.46c1.57.68 3.16.97 4.62.97 3.36 0 5.67-1.66 5.67-4.55-.02-4.81-6.19-3.95-6.19-5.58Z"
        />
      </svg>
    ),
  },
  {
    name: "Flutterwave",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path fill="#F5A623" d="M12 12C8.5 6.8 4.2 5.4 2.5 7.1c-1.7 1.7-.3 6 4.9 9.5L12 12Z" />
        <path fill="#00ACAC" d="M12 12c3.5-5.2 7.8-6.6 9.5-4.9 1.7 1.7.3 6-4.9 9.5L12 12Z" />
        <path fill="#FF5E62" d="M12 12c-4.2 3.2-5.4 7-3.6 8.6 1.8 1.6 5.4-.5 7.2-4.2L12 12Z" />
        <circle cx="12" cy="12" r="2.2" fill="#091E42" />
      </svg>
    ),
  },
  {
    name: "PayPal",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#003087"
          d="M7.5 3h6.2c3.2 0 5.1 1.6 4.6 4.7-.5 3.4-2.8 5.1-6.1 5.1H9.7L8.4 20H4.7L7.5 3Z"
        />
        <path
          fill="#0079C1"
          opacity="0.88"
          d="M10.2 6.8h5.3c2.6 0 4.1 1.3 3.7 3.9-.4 2.8-2.3 4.3-5.1 4.3h-2.1L10.9 22H7.8l2.4-15.2Z"
        />
      </svg>
    ),
  },
  {
    name: "Digital Banking",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <circle cx="9.2" cy="12" r="6.2" fill="#EB001B" />
        <circle cx="14.8" cy="12" r="6.2" fill="#F79E1B" fillOpacity="0.88" />
      </svg>
    ),
  },
  {
    name: "OpenAI",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="8.8"
          stroke="#10A37F"
          strokeWidth="2.2"
          strokeDasharray="6 2.5"
        />
        <polygon
          points="12,6.4 16.8,9.2 16.8,14.8 12,17.6 7.2,14.8 7.2,9.2"
          stroke="#0f172a"
          strokeWidth="1.8"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: "Gemini",
    renderMark: (suffix) => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <defs>
          <linearGradient id={`gemini-${suffix}`} x1="2" y1="2" x2="22" y2="22">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="52%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#gemini-${suffix})`}
          d="M12 2C12 7.52 7.52 12 2 12c5.52 0 10 4.48 10 10 0-5.52 4.48-10 10-10-5.52 0-10-4.48-10-10Z"
        />
      </svg>
    ),
  },
  {
    name: "Microsoft",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect x="2.5" y="2.5" width="8.8" height="8.8" fill="#F25022" />
        <rect x="12.7" y="2.5" width="8.8" height="8.8" fill="#7FBA00" />
        <rect x="2.5" y="12.7" width="8.8" height="8.8" fill="#00A4EF" />
        <rect x="12.7" y="12.7" width="8.8" height="8.8" fill="#FFB900" />
      </svg>
    ),
  },
  {
    name: "Apple",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#0f172a" aria-hidden="true">
        <path d="M16.52 12.66c-.02-2.15 1.75-3.19 1.83-3.24-1-1.46-2.55-1.66-3.1-1.68-1.32-.13-2.58.78-3.25.78-.67 0-1.71-.76-2.81-.74-1.45.02-2.78.84-3.53 2.14-1.5 2.61-.38 6.47 1.08 8.59.72 1.04 1.57 2.2 2.69 2.16 1.08-.04 1.49-.7 2.8-.7 1.31 0 1.68.7 2.82.68 1.16-.02 1.9-1.06 2.61-2.1.82-1.2 1.16-2.36 1.18-2.42-.03-.01-2.3-.88-2.32-3.47ZM14.37 6.32c.6-.72 1-1.73.89-2.73-.86.04-1.91.57-2.53 1.3-.55.64-1.04 1.66-.91 2.64.96.08 1.95-.49 2.55-1.21Z" />
      </svg>
    ),
  },
  {
    name: "Amazon",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#0f172a"
          d="M14.7 13.8c0 1.2.03 2.2-.58 3.26-.49.87-1.27 1.4-2.14 1.4-1.19 0-1.88-.9-1.88-2.24 0-2.63 2.36-3.11 4.6-3.11v.69Zm3.1 4.62c-.2.18-.5.2-.73.07-1.02-.85-1.2-1.24-1.76-2.05-1.68 1.71-2.87 2.22-5.05 2.22-2.58 0-4.58-1.59-4.58-4.78 0-2.49 1.35-4.18 3.27-5.01 1.66-.73 3.99-.86 5.76-1.06v-.4c0-.73.06-1.6-.38-2.23-.38-.57-1.1-.81-1.74-.81-1.18 0-2.24.61-2.5 1.86-.05.28-.26.55-.54.57L6.2 6.47c-.26-.06-.54-.27-.47-.68C6.44 2.05 9.83 1.5 12.87 1.5c1.55 0 3.58.41 4.8 1.59 1.55 1.45 1.4 3.38 1.4 5.48v4.96c0 1.49.62 2.14 1.2 2.95.21.29.25.64-.01.86l-2.46 1.08Z"
        />
        <path
          fill="none"
          stroke="#FF9900"
          strokeWidth="2.1"
          strokeLinecap="round"
          d="M3.8 19.6c4.5 2.8 11.4 2.8 16.2-.4M17.8 17.8l2.7 1.1-.8 2.6"
        />
      </svg>
    ),
  },
  {
    name: "Meta",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M3.2 14.4c0-3.3 2.1-6.4 4.6-6.4 1.8 0 3.1 1.4 4.2 3.3 1.1-1.9 2.4-3.3 4.2-3.3 2.5 0 4.6 3.1 4.6 6.4 0 2.1-1.2 3.6-2.9 3.6-1.6 0-2.9-1.2-4.4-3.6L12 12l-1.5 2.4c-1.5 2.4-2.8 3.6-4.4 3.6-1.7 0-2.9-1.5-2.9-3.6Z"
          stroke="#0081FB"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "NVIDIA",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect x="2" y="3" width="20" height="18" rx="4" fill="#76B900" />
        <path
          d="M5.5 12c2.2-3.3 5.5-4.5 9.2-3.2 2.4.8 3.8 2.3 3.8 3.2-1.5 2.4-4.7 3.8-8.1 3.2-2.1-.4-3.6-1.6-3.4-2.8.2-1.2 1.8-1.9 3.8-1.5 1.6.3 2.7 1.2 2.7 1.8"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Anthropic",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#D97757" fillOpacity="0.16" />
        <path
          d="M8.8 5.5 4.2 18.5h2.7l1-3h4.5l1 3h2.7L11.5 5.5H8.8Zm.1 7.6 1.3-4.1 1.3 4.1H8.9Zm5.8-7.6 4.5 13h2.6l-4.5-13h-2.6Z"
          fill="#C6613F"
        />
      </svg>
    ),
  },
  {
    name: "DeepMind",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#4285F4" fillOpacity="0.14" />
        <path
          d="M12 4.5 18.5 8.2v7.6L12 19.5 5.5 15.8V8.2L12 4.5Z"
          stroke="#1A73E8"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="12" cy="12" r="3" fill="#00BFA5" />
      </svg>
    ),
  },
  {
    name: "Cohere",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect x="2.5" y="5" width="11.5" height="6.5" rx="3.25" fill="#39594D" />
        <circle cx="18.2" cy="8.25" r="3.25" fill="#FF7759" />
        <rect x="8.5" y="13" width="13" height="6.5" rx="3.25" fill="#D18EE2" />
        <circle cx="5.2" cy="16.25" r="2.8" fill="#39594D" />
      </svg>
    ),
  },
  {
    name: "Mistral AI",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="4" width="4" height="4" fill="#F7D046" />
        <rect x="17" y="4" width="4" height="4" fill="#F7D046" />
        <rect x="3" y="8" width="8" height="4" fill="#F2A73B" />
        <rect x="13" y="8" width="8" height="4" fill="#F2A73B" />
        <rect x="3" y="12" width="18" height="4" fill="#EE792F" />
        <rect x="3" y="16" width="4" height="4" fill="#E10500" />
        <rect x="10" y="16" width="4" height="4" fill="#E10500" />
        <rect x="17" y="16" width="4" height="4" fill="#E10500" />
      </svg>
    ),
  },
  {
    name: "Databricks",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 3.5 3.5 8.2 12 12.9l8.5-4.7L12 3.5Z" fill="#FF3621" />
        <path
          d="M3.5 12.2 12 16.9l8.5-4.7M3.5 16.1 12 20.8l8.5-4.7"
          stroke="#FF3621"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Hugging Face",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#FFD21E" />
        <circle cx="8.8" cy="10" r="1.4" fill="#0f172a" />
        <circle cx="15.2" cy="10" r="1.4" fill="#0f172a" />
        <path
          d="M8.2 14.2c1 1.8 2.3 2.6 3.8 2.6s2.8-.8 3.8-2.6"
          fill="none"
          stroke="#0f172a"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "IBM",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#054ADA" />
        <path
          d="M4.5 8h15M4.5 10.6h15M4.5 13.4h15M4.5 16h15"
          stroke="#fff"
          strokeWidth="1.7"
          strokeDasharray="3.2 1.6"
        />
      </svg>
    ),
  },
  {
    name: "Oracle",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect
          x="2.8"
          y="6.8"
          width="18.4"
          height="10.4"
          rx="5.2"
          stroke="#C74634"
          strokeWidth="2.8"
        />
      </svg>
    ),
  },
  {
    name: "Adobe",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#FA0F00" />
        <path
          fill="#fff"
          d="M14.6 4.5H20v15l-5.4-15Zm-5.2 0H4v15l5.4-15ZM12 10.1l3.5 9.4H13l-1-2.8H9.5L12 10.1Z"
        />
      </svg>
    ),
  },
  {
    name: "Salesforce",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#00A1E0"
          d="M10.1 6.2a4.6 4.6 0 0 1 7.6 1.8 3.9 3.9 0 0 1 4.3 3.9c0 2.2-1.8 4-4 4H6.4a4.2 4.2 0 0 1-.8-8.3 4.3 4.3 0 0 1 4.5-1.4Z"
        />
      </svg>
    ),
  },
  {
    name: "SAP",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <polygon points="2,5 22,5 15,19 2,19" fill="#008FD3" />
        <circle cx="8.5" cy="12" r="2.8" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Shopify",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path fill="#95BF47" d="M6.2 6.8 16.4 5l2.8 14.8-11.2 1.7-3.2-13.2 1.4-1.5Z" />
        <path
          fill="none"
          stroke="#5E8E3E"
          strokeWidth="1.6"
          d="M9.4 6.2c0-1.8 1.1-3.2 2.5-3.2s2.5 1.4 2.5 3.2"
        />
        <path
          fill="#fff"
          d="M12.7 10.5c-.9-.4-1.4-.7-1.4-1.2 0-.5.5-.8 1.2-.8.6 0 1.2.2 1.6.5l.6-1.4c-.5-.3-1.3-.6-2.2-.6-1.6 0-2.8.9-2.8 2.3 0 1.3.9 1.9 2.1 2.4.9.4 1.3.7 1.3 1.2 0 .6-.5.9-1.3.9-.8 0-1.6-.3-2.1-.7l-.6 1.4c.6.5 1.6.8 2.7.8 1.8 0 3-.9 3-2.4 0-1.3-.8-1.9-2.1-2.4Z"
        />
      </svg>
    ),
  },
  {
    name: "Uber",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#000" />
        <circle cx="12" cy="12" r="5.5" stroke="#fff" strokeWidth="2.1" fill="none" />
        <rect x="10.2" y="10.2" width="3.6" height="3.6" fill="#fff" />
        <path d="M6.5 12h3.7" stroke="#fff" strokeWidth="2.1" />
      </svg>
    ),
  },
  {
    name: "Alibaba",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path
          d="M4 13.5c0-4.2 3.6-7.5 8-7.5 4.4 0 8 3.3 8 7.5 0 2.6-1.6 4.5-3.9 4.5-1.9 0-3.2-1.3-3.2-3.2V9.8c0-1.2-1-2-2.2-2-2 0-3.7 1.8-3.7 4.2 0 2.2 1.4 3.8 3.3 3.8"
          stroke="#FF6A00"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Tencent",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <polygon
          points="3,6 21,6 18.8,9.8 13.8,9.8 10.6,19.5 6.6,19.5 9.8,9.8 4.2,9.8"
          fill="#0052D9"
        />
      </svg>
    ),
  },
  {
    name: "Samsung Electronics",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10.2" ry="5.6" transform="rotate(-16 12 12)" fill="#1428A0" />
        <circle cx="12" cy="12" r="2.1" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Huawei",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#CF0A2C"
          d="M11.2 4.2c-1.5 2.4-1.4 5.9.3 9.3-2.5-2.6-4.8-3.8-6.9-3.2-.6 2 1.2 4.8 5.2 6.8-3.2-.4-5.7.2-6.8 1.7 1.6 1.5 4.4 1.6 7.8.4m2 0c3.4 1.2 6.2 1.1 7.8-.4-1.1-1.5-3.6-2.1-6.8-1.7 4-2 5.8-4.8 5.2-6.8-2.1-.6-4.4.6-6.9 3.2 1.7-3.4 1.8-6.9.3-9.3"
        />
      </svg>
    ),
  },
  {
    name: "ByteDance",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="6" width="3.2" height="12" rx="1" fill="#325AB4" />
        <rect x="8.2" y="9.5" width="3.2" height="8.5" rx="1" fill="#3C8CFF" />
        <rect x="13.4" y="4.5" width="3.2" height="11" rx="1" fill="#00C8D2" />
        <rect x="18.6" y="7.5" width="3.2" height="12" rx="1" fill="#78E6DC" />
      </svg>
    ),
  },
  {
    name: "Sony",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#0f172a" />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fill="#fff"
          fontSize="7.2"
          fontFamily="Georgia, serif"
          fontWeight="bold"
          letterSpacing="0.6"
        >
          SONY
        </text>
      </svg>
    ),
  },
  {
    name: "Dell Technologies",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" stroke="#0076CE" strokeWidth="2.1" />
        <path
          d="M8.5 12 12 8.5 15.5 12 12 15.5 8.5 12Z"
          stroke="#0076CE"
          strokeWidth="2"
          fill="#0076CE"
          fillOpacity="0.15"
        />
      </svg>
    ),
  },
  {
    name: "Intel",
    renderMark: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#0068B5" fillOpacity="0.12" />
        <rect x="10.4" y="9.5" width="3.2" height="9.5" rx="1" fill="#0068B5" />
        <rect x="10.4" y="4.8" width="3.2" height="3" rx="0.8" fill="#00C7FD" />
      </svg>
    ),
  },
];

export function TechMarquee() {
  return (
    <div
      aria-label="Global technology, AI, cloud, and payment platforms ecosystem"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#f8fafc] py-2.5"
    >
      {/* Edge fade gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f8fafc] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f8fafc] to-transparent sm:w-20"
      />

      {/* Continuous right-to-left track (never pauses) */}
      <div className="flex w-max animate-logo-marquee">
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            aria-hidden={groupIndex === 1 ? "true" : undefined}
            className="flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3 sm:pr-3"
          >
            {TECH_BRANDS.map((brand) => (
              <div
                key={`${brand.name}-${groupIndex}`}
                className="inline-flex shrink-0 select-none items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3 py-1.5 shadow-2xs"
              >
                {brand.renderMark(String(groupIndex))}
                <span className="text-xs font-bold tracking-tight text-slate-800">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
