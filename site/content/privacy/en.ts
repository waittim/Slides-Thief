export default {
  "heading": "Privacy notice",
  "description": "Slides Thief processes photos and PDFs locally in the browser. Usage analytics can be disabled in About. Contact support@slidesthief.com.",
  "sections": [
    [
      "Who operates this site and how to contact us",
      "Slides Thief is an independent project by Zekun Wang. For privacy questions or requests, email {email}. Please do not post personal information in public GitHub issues."
    ],
    [
      "Photos and PDFs",
      "The web app processes selected photos and creates PDFs locally in your browser. It does not upload source photos or generated PDFs to our servers. The Python CLI processes local files on your device."
    ],
    [
      "Usage analytics",
      "We use Google Analytics 4 on the editor, guides and documentation. This standalone privacy page does not load analytics. We check your saved choice first. Without a choice, an edge service returns a yes or no decision about analytics cookies. The app does not store your country or IP address. In the European Economic Area (EEA), the United Kingdom and Switzerland, we ask before enabling analytics cookies. We also ask if your location is unknown or the service fails. In these cases, until you choose, Google receives limited visit signals without reading or writing analytics cookies. In all other identified regions, including Singapore and Hong Kong, analytics cookies and full measurement are on by default. Even without cookies, requests to Google can include network and browser information. Accept to allow analytics cookies and full measurement. Reject to stop analytics. Advertising storage, advertising user data and ad personalization remain disabled.",
      "With full measurement we send page views and editor events for image import counts (including whether an import contains HEIC/HEIF), export page counts, download starts, corner adjustments, and fixed processing error codes. We do not send file names, file sizes, raw error messages, photo pixels, or PDFs as app event parameters. A download-start event means an attempted download or open action, not a confirmed saved file.",
      "Google Analytics may also process browser, device, and network information and set analytics cookies. Google describes its processing in the {policy}. The site's Google Analytics data stream has enhanced measurement limited to page views. Automatic file-download, site-search, form, outbound-click, scroll, and video events are disabled."
    ],
    [
      "Your choice and retention",
      "You can change your choice in the editor’s {about} dialog or under {analytics} on guides and documentation pages. This browser stores your choice and its date locally. After 180 days, an acceptance requires renewal and only cookieless signals are sent until you decide. A rejection stays in effect until you opt in or clear the site data. Rejecting stops further measurement and removes accessible Google Analytics cookies. A tag already loaded stays on the current page until reload. Later visits with a saved refusal do not load it.",
      "Our Google Analytics property currently retains event data for 2 months and user data for 14 months. New user activity resets the user-data retention period. These settings do not affect most aggregate reports. Google's separate processing is described in its privacy policy above. Contact us through the email address above to ask about retention or request access or deletion where applicable."
    ],
    [
      "Your rights",
      "Depending on your location, you may have rights to access, correct, delete, or restrict processing of personal data, to object to processing, and to withdraw consent where consent applies. Contact us privately using the email address above to make a request. Where applicable, you may also complain to your local data protection authority."
    ]
  ]
} as const;
