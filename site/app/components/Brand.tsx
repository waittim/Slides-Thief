import type { LocaleCopy } from "../i18n";

export function Brand({ text, heading = false, href }: { text: LocaleCopy; heading?: boolean; href?: string }) {
  const Wrapper = href ? "a" : "div";
  const Title = heading ? "h1" : "span";
  return (
    <Wrapper className="brand" href={href}>
      <span className="mark" aria-hidden="true">
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 10.5L24 8.5V21.5L8 23.5V10.5Z" fill="var(--logo-slide, #F5F7F2)" />
          <path d="M11 13.625L21 12.375V13.375L11 14.625Z" fill="var(--logo-lines, #64717A)" />
          <path d="M11 16.125L19 15.125V16.125L11 17.125Z" fill="var(--logo-lines, #64717A)" />
          <path d="M11 18.625L16 18.0V19.0L11 19.625Z" fill="var(--logo-lines, #64717A)" />
        </svg>
      </span>
      <Title className="brandText">{text.brandName}</Title>
    </Wrapper>
  );
}
