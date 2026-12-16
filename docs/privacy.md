# Privacy

The public privacy notice is available at
[slidesthief.com/privacy.html](https://slidesthief.com/privacy.html). Slides Thief
is an independent project by Zekun Wang. For privacy questions or requests,
email [support@slidesthief.com](mailto:support@slidesthief.com).
Do not post personal information in public GitHub issues.

The web app processes selected photos and creates PDFs locally in the browser.
It does not upload source photos or generated PDFs to a server. The Python CLI
also processes local files. Integrations should preserve this source-image
boundary.

We use Google Analytics 4 on the editor, guides and documentation. This standalone privacy page does not load analytics. We check your saved choice first. Without a choice, an edge service returns a yes or no decision about analytics cookies. The app does not store your country or IP address. In the European Economic Area (EEA), the United Kingdom and Switzerland, we ask before enabling analytics cookies. We also ask if your location is unknown or the service fails. In these cases, until you choose, Google receives limited visit signals without reading or writing analytics cookies. In all other identified regions, including Singapore and Hong Kong, analytics cookies and full measurement are on by default. Even without cookies, requests to Google can include network and browser information. Accept to allow analytics cookies and full measurement. Reject to stop analytics. Advertising storage, advertising user data and ad personalization remain disabled.

In full mode the app sends page views and events including image import counts and whether
an import includes HEIC/HEIF, export page counts, download-start counts,
corner-adjustment events, and fixed processing error codes. The app's event
parameters are restricted to these values. They do not include file names,
file sizes, raw error messages, image pixels, or generated PDFs. A download-start
event records an attempted browser download or open action, not confirmation
that the file was saved. It has no event parameters, so Google Analytics counts
these actions by the number of events received.

Google Analytics may process browser, device, and network information and may
set analytics cookies when enabled. Its separate processing is described in
the [Google Privacy Policy](https://policies.google.com/privacy).
The current GA4 property retains event data for 2 months and user data for 14
months, with user-data retention reset by new activity. These settings do not
affect most aggregate reports.

You can change your choice in the editor’s **About** dialog or under **Usage analytics** on guides and documentation pages. This browser stores your choice and its date locally. After 180 days, an acceptance requires renewal and only cookieless signals are sent until you decide. A rejection stays in effect until you opt in or clear the site data. Rejecting stops further measurement and removes accessible Google Analytics cookies. A tag already loaded stays on the current page until reload. Later visits with a saved refusal do not load it.

Google Analytics can also generate events outside the app's event whitelist.
For the `slidesthief.com` data stream (`G-74RGGMV3PH`), **Enhanced measurement**
is configured to keep only page views enabled. File downloads, site search,
form interactions, outbound clicks, scrolls, and video engagement are disabled.
In particular, Google's automatic file-download event can include a `file_name` parameter,
and its site-search event can include a URL query value. These stream settings
are managed in Google Analytics rather than this repository and must be checked
again before each release or if the stream is replaced.
