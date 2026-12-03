UFC 250 FREEDOM - FIVE PAGE WEBSITE
Shubham Patel

INSTALL IN YOUR EXISTING WEBSITE
1. Back up your website folder.
2. Extract this ZIP. Copy its contents into your website folder.
3. Replace index.html and results.html with the included versions; they now link
   to info.html, stage.html, and poll.html instead of placeholder # links.
4. Merge the included assets folder with your original assets folder.
   Keep your original images. Do not delete that folder or replace it wholesale.
5. The published filenames must be index.html, results.html, and styles.css,
   without the (1) suffix used by the uploaded copies.
6. Preview using your editor's local web server, for example VS Code Live Server.

WHAT IS INCLUDED
Home and Results: existing content with complete navigation and shared footer.
Info: 14 semantic fighter cards with the prototype's names, classes, and records.
Stage: responsive scenic banner plus design, cost, and significance cards.
Poll: three dropdowns, comments, a radio rating, and a consent checkbox.
Existing fight-filter.js and fight-filter.css remain included and functional.
pages.css and roster-positions.css contain the new layout and portrait rules.

IMAGES
The new pages use the supplied WebP reference images as image sprites and scenic
backgrounds. The cards, headings, form, and navigation are real HTML; each page
is not a flattened screenshot. Cropping is done in CSS without altering the
original image files. The logo also uses the supplied reference image.
The original Home/Results image files were not included in this request.
ORIGINAL_ASSETS_NEEDED.txt lists the files to retain from your original website.
For the sharpest future version, you can replace the portrait sprites with
individual fighter photo files and the banners with clean original images.

POLL AND DATABASE CONNECTION
The poll currently saves one latest response in this browser's localStorage.
It explicitly tells visitors this is device-only storage, not a shared database.
It validates required answers, a trimmed comment length of at least 10
characters, and a maximum of 1000 characters. Errors are linked to each field.
Failed saves keep the answers and never show a false success message.

To send answers to your earlier database/form service, configure its HTTPS
endpoint in poll-config.js. poll.js sends this JSON structure:
{
  "favoriteFight": "Justin Gaethje vs Ilia Topuria",
  "favoriteFighter": "Justin Gaethje",
  "favoriteMoment": "The main event finish",
  "thoughts": "Your comment of 10 to 1000 characters",
  "rating": 5,
  "consent": true,
  "submittedAt": "ISO timestamp"
}
Your service must accept POST requests with Content-Type: application/json,
allow your GitHub Pages origin through CORS, validate input server-side, and
return a 2xx response only after accepting the submission. An existing service
may require different field names, authentication, or a different payload; adapt
the integration to that service before enabling it. Never put database passwords
or private service keys in public JavaScript. Blank endpoint = local-only mode.
No live database connection has been configured or verified in this package.

CONTENT
The supplied prototype contains event outcomes, fighter records, and budget
claims. This website identifies them as class-project concept content. Stage
text explains the $60 million number as a concept assumption, not a verified
historical event cost.

CHECKS COMPLETED
- JavaScript syntax checks.
- Unit checks for all fight-filter options and restoring seven fights.
- Poll checks for required answers, whitespace-only comments, live error
  correction, saving, blocked storage, online success, rejected responses,
  connection failure, and HTTPS enforcement. Network requests were mocked.
- Local structural checks on all five HTML pages: unique IDs, a single h1,
  complete navigation, metadata, labels, and ARIA references.
- New stylesheet block balance and referenced background-image existence.
These checks are not official W3C validation, an accessibility certification,
Lighthouse results, a real database test, or browser rendering verification.
The available Chromium launcher had no installed browser binary, so browser
layout testing and Lighthouse could not be completed in this environment.

BEFORE THE FINAL SUBMISSION
- Keep all original assets so Home and Results images load.
- Connect the real form/database service; localStorage alone does not meet a
  shared-database requirement.
- Confirm poll submissions actually reach that database.
- Run HTML and CSS validation on every page.
- Check keyboard navigation, contrast, and accessibility on every page.
- Run Lighthouse using Mobile on every page and fix reported problems.
- Check widths such as 320px, 375px, 768px, 1024px, and a desktop width.
- Check all links and refresh each published page after upload.
- Push the complete website to your GitHub repository and publish GitHub Pages.
- Submit both the published website URL and the repository URL.
The GitHub URLs, original assets, previous database endpoint, and usability
survey results were not supplied; they have not been invented or inferred.
