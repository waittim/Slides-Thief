export function WorkflowIcon({ workflow }: { workflow: "browser" | "python" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {workflow === "browser" ? (
        <>
          <path d="M10 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7M2 9h20M6 6.5h.2m2.8 0h.2" />
          <path d="m13 12 8 4-3.5 1.5L16 21z" />
        </>
      ) : (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m6 9 3 3-3 3m6 0h5" />
        </>
      )}
    </svg>
  );
}

function SlideContent() {
  return (
    <>
      <rect x="15" y="14" width="61" height="6" rx="3" fill="var(--text)" />
      <path d="M17 29h37" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" opacity=".55" />
      <g fill="var(--accent-2)">
        <path d="M16 76h15v12H16zM41 68h15v20H41zM66 59h15v29H66z" opacity=".26" />
        <path d="M91 63h15v25H91zM116 48h15v40h-15z" opacity=".55" />
        <path d="M141 37h15v51h-15z" />
        <path d="m17 64 32-9 24-13 25 6 50-28" fill="none" stroke="var(--accent-2)"
          strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <circle cx="148" cy="20" r="4" fill="var(--accent)" />
    </>
  );
}

export function CorrectionDiagram() {
  return (
    <svg className="docsDiagram" aria-hidden="true" viewBox="0 0 420 200" fill="none">
      <path d="M12 49h12m-6-6v12m146 112h12m-6-6v12m220-148h12m-6-6v12m-12 148h12m-6-6v12"
        stroke="var(--muted)" opacity=".55" />
      <g transform="translate(26 69) matrix(.79 -.17 .06 .82 0 0)">
        <rect x="-11" y="-13" width="194" height="128" rx="8" fill="var(--panel-strong)" stroke="var(--line)" />
        <rect width="172" height="102" fill="var(--panel)" stroke="var(--accent-2)" strokeWidth="2" />
        <SlideContent />
        <g fill="var(--handle)" stroke="var(--color-ink-900)" strokeWidth="2">
          <circle r="5" /><circle cx="172" r="5" /><circle cx="172" cy="102" r="5" /><circle cy="102" r="5" />
        </g>
      </g>
      <path d="M191 99h26m-9-9 9 9-9 9" stroke="var(--accent-2)" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(236 48)">
        <rect x="6" y="7" width="172" height="102" rx="5" fill="var(--accent-2)" opacity=".14" />
        <rect width="172" height="102" rx="5" fill="var(--panel)" stroke="var(--accent-2)" strokeWidth="2" />
        <SlideContent />
      </g>
    </svg>
  );
}
