import { Fragment } from "react";
import { privacyNotices } from "../../content/privacy";
import { localUrl, privacyPath } from "../paths";
import { analyticsConsentCopy, copy, type LocaleValue } from "../i18n";

export interface PrivacyNoticeContentProps {
  locale?: LocaleValue;
  openExternalLabel?: string;
  privacyNoticeUpdatedLabel?: string;
  standaloneUrl?: string;
  supportEmail?: string;
  googlePolicyUrl?: string;
}

type SectionProps = Pick<PrivacyNoticeContentProps, "supportEmail" | "googlePolicyUrl"> & {
  locale: LocaleValue;
  modal?: boolean;
};

export function PrivacySections({
  locale,
  modal = false,
  supportEmail = "support@slidesthief.com",
  googlePolicyUrl = "https://policies.google.com/privacy",
}: SectionProps) {
  const Heading = modal ? "h4" : "h2";
  const labels = analyticsConsentCopy[locale];
  const insertions = {
    "{email}": <a href={`mailto:${supportEmail}`}>{supportEmail}</a>,
    "{policy}": <a href={googlePolicyUrl} target="_blank" rel="noopener noreferrer">{labels.googlePolicy}</a>,
    "{about}": <strong>{copy[locale].infoTitle}</strong>,
    "{analytics}": <strong>{labels.title}</strong>,
  };
  return privacyNotices[locale].sections.map(([heading, ...paragraphs]) => (
    <section key={heading} className={modal ? "modalPrivacySection" : undefined}>
      <Heading className={modal ? "modalPrivacySectionTitle" : undefined}>{heading}</Heading>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={modal ? "modalPrivacySectionText" : undefined}>
          {paragraph.split(/(\{\w+\})/).map((part, i) => (
            <Fragment key={i}>{insertions[part as keyof typeof insertions] ?? part}</Fragment>
          ))}
        </p>
      ))}
    </section>
  ));
}

export function PrivacyNoticeContent({
  locale = "en",
  openExternalLabel = analyticsConsentCopy[locale].openExternal,
  privacyNoticeUpdatedLabel = analyticsConsentCopy[locale].privacyNoticeUpdated,
  standaloneUrl = localUrl(privacyPath(locale)),
  supportEmail,
  googlePolicyUrl,
}: PrivacyNoticeContentProps) {
  return (
    <article className="modalPrivacyArticle" lang={locale}>
      <header className="modalPrivacyArticleHeader" lang={locale}>
        <p className="modalPrivacyUpdated">{privacyNoticeUpdatedLabel}</p>
        <a
          href={standaloneUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="modalPrivacyOpenExternal"
        >
          <span>{openExternalLabel}</span>
          <span aria-hidden="true"> ↗</span>
        </a>
      </header>

      <div className="modalPrivacySections">
        <PrivacySections locale={locale} modal supportEmail={supportEmail} googlePolicyUrl={googlePolicyUrl} />
      </div>
    </article>
  );
}
