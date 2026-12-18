NUTRITION AND HEALTH AWARENESS WEBSITE
=====================================

Open index.html in Chrome to preview. No installation is needed.

FILES
  index.html, learn.html, myths.html, videos.html, survey.html, feedback.html, about.html
  css/style.css   : all colours and layout
  js/config.js    : YOUR LINKS (survey, feedback, videos) - edit this first
  js/script.js    : language toggle, plate, forms (no need to edit)

BEFORE YOU PUBLISH
  1. Create the survey in Google Forms (use Appendix B of your report). Settings: do not collect email addresses.
  2. Google Forms > Send > the <> tab > copy only the src="..." link. Paste it into SURVEY_FORM_URL in js/config.js.
  3. Do the same for a short feedback form (FEEDBACK_FORM_URL).
  4. Record or choose three short videos, upload to YouTube, and paste each video ID in js/config.js.
  5. Ask your dietitian to review the content pages (learn.html and myths.html). Ask a Kannada speaker to check the Kannada text.
  6. Responses: in the form, open Responses and click the Sheets icon to send answers to Google Sheets.

PUBLISH FREE ON GITHUB PAGES
  1. github.com > New repository (Public) > upload ALL files and folders.
  2. Settings > Pages > Source: main branch, / (root) > Save.
  3. After a minute your site is at https://YOURNAME.github.io/REPOSITORY-NAME/

TO EDIT TEXT
  Each text has two versions: data-en (English) and data-kn (Kannada). Change both.
