import type { GuideRoute } from "../catalog";

const paper = "var(--panel)";
const teal = "var(--accent-2)";
const red = "var(--accent)";

function Drawing({ route }: { route: GuideRoute }) {
  switch (route) {
    case "slide-photos-to-pdf/":
      return (
        <>
          <rect x="16" y="20" width="58" height="42" rx="3" fill={paper} transform="rotate(-10 45 41)" />
          <rect x="21" y="23" width="58" height="42" rx="3" fill={paper} transform="rotate(-5 50 44)" />
          <rect x="26" y="26" width="58" height="42" rx="3" fill={paper} />
          <path d="M34 34h22m-22 6h13" />
          <path d="M34 57c9-24 19 16 31-10" stroke={teal} strokeWidth="3" />
          <rect x="60" y="50" width="32" height="18" rx="3" fill={red} stroke="none" />
          <text x="76" y="63" textAnchor="middle" fill="var(--danger-text)" stroke="none" fontSize="11" fontWeight="700">PDF</text>
        </>
      );
    case "perspective-correction/":
      return (
        <>
          <path d="M18 27 79 15l7 46-73 6z" stroke={teal} fill={paper} />
          <path d="m28 35 26-5m-27 14 37-6m-38 15 23-3" />
          <g fill="var(--handle)" stroke="var(--color-ink-900)">
            <circle cx="18" cy="27" r="4" /><circle cx="79" cy="15" r="4" />
            <circle cx="86" cy="61" r="4" /><circle cx="13" cy="67" r="4" />
          </g>
          <path d="m60 48 20 8-9 3-3 10z" fill="var(--text)" stroke={paper} strokeWidth="1.5" />
        </>
      );
    case "batch-slide-correction/":
      return (
        <>
          {[0, 1, 2].map(i => (
            <g key={i} transform={`translate(${10 + i * 14} ${13 + i * 12})`}>
              <rect width="51" height="34" rx="3" fill={paper} />
              <path d="M7 8h14" />
              <path d="M7 22c11-18 18 15 35-7" stroke={teal} />
            </g>
          ))}
          <circle cx="83" cy="62" r="11" fill={teal} stroke={paper} />
          <path d="m78 62 4 4 6-8" stroke="var(--accent-2-text)" />
        </>
      );
    case "heic-to-pdf/":
      return (
        <>
          <g transform="rotate(-9 40 43)">
            <rect x="22" y="10" width="36" height="64" rx="7" fill={paper} />
            <path d="M36 16h8m-9 52h10" />
          </g>
          <rect x="33" y="24" width="55" height="38" rx="4" stroke={teal} fill={paper} />
          <circle cx="72" cy="35" r="4" fill={red} stroke="none" />
          <path d="m40 54 12-16 11 13 6-7 11 10" stroke={teal} />
        </>
      );
    case "whiteboard-to-pdf/":
      return (
        <>
          <path d="M29 56 21 72m50-16 8 16M50 12v6" />
          <rect x="11" y="18" width="78" height="41" rx="3" fill={paper} />
          <path d="M21 28h21m-21 6h13" />
          <path d="M22 48q12-14 19-4t22-13l12 7" stroke={teal} strokeWidth="3" />
          <path d="m61 43 10 6m0-6-10 6M31 56h12" stroke={red} strokeWidth="3" />
        </>
      );
    case "document-scanner/":
      return (
        <>
          <path d="M28 12h32l12 12v48H28z" fill={paper} />
          <path d="M60 12v13h12M37 26h12m-12 8h26m-26 16h26m-26 8h17" />
          <path d="M17 28V16h7m52 0h7v12M17 56v12h7m52 0h7V56" stroke={teal} />
          <path d="M15 42h70" stroke={red} strokeWidth="3" />
        </>
      );
  }
}

export function GuideIllustration({ route }: { route: GuideRoute }) {
  return (
    <svg className="guideIllustration" viewBox="0 0 100 84" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <Drawing route={route} />
    </svg>
  );
}
