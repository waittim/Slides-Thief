import { useState } from "react";
import { analyticsConsentCopy, type LocaleValue } from "../i18n";
import { Button, Icon } from "./ui";

interface Props {
  locale: LocaleValue;
  inactive: boolean;
  onDetails: () => void;
  onChoose: (granted: boolean) => void;
}

export function AnalyticsConsentBanner({ locale, inactive, onDetails, onChoose }: Props) {
  const text = analyticsConsentCopy[locale];
  // Collapse only for this visit. A disclosure toggle never records consent.
  const [expanded, setExpanded] = useState(true);
  return (
    <section
      className="analyticsConsentBanner"
      aria-labelledby="analytics-consent-title"
      aria-hidden={inactive || undefined}
      inert={inactive || undefined}
    >
      <button
        type="button"
        className="analyticsConsentToggle"
        aria-expanded={expanded}
        aria-controls="analytics-consent-options"
        onClick={() => setExpanded(!expanded)}
      >
        <strong id="analytics-consent-title">{text.title}</strong>
        {!expanded && <span>· {text.limited}</span>}
        <Icon name={expanded ? "chevron.down" : "chevron.up"} size={15} aria-hidden="true" />
      </button>
      <div id="analytics-consent-options" className="analyticsConsentBody" hidden={!expanded}>
        <p>{text.description}</p>
        <button type="button" className="analyticsConsentDetails" aria-haspopup="dialog" onClick={onDetails}>
          {text.details}
        </button>
        <div className="analyticsConsentActions">
          <Button onClick={() => onChoose(false)}>{text.reject}</Button>
          <Button variant="accent" onClick={() => onChoose(true)}>{text.accept}</Button>
        </div>
      </div>
    </section>
  );
}
