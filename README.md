# Workshop (workshop.veritythink.com)

Static pages for the Workshop projects. Each project lives in its own folder with an index.html.

## Starting a new project page

1. Copy `templates/project-page.html` to `<project-slug>/index.html`.
2. Replace every ALL-CAPS placeholder: title, description, eyebrow, headline (plain words plus one accent word in `<em>`), intro line, the stat tiles, the "How it works" steps and the "House rules".
3. Leave these alone, so every page looks the same:
   - the `<style>` block (colors, fonts, spacing)
   - the logo and menu: verity•think, then Home, Blog, Reading Room, Workshop, About (Workshop highlighted)
   - the "Back to the Workshop" link
   - the footer and the `nav.js` script line at the very end. nav.js fills the menu and footer from the Navigation and Site text tabs of the content Sheet, so changing those tabs updates every page.
4. Keep all House rules as check marks (`class="yes"`).
5. Do not link to private sheets or files. Public pages describe the machine, not the data.
6. If a page needs extra parts (a chart, a sign-in), add them inside `<main>` and add their CSS after the existing styles. Do not edit the shared header, menu or footer markup.
7. Add the project as a row in the Workshop tab of the content Sheet (https://docs.google.com/spreadsheets/d/1q_zRZAti7SM76bddiLNPyT4SM1-8tfcUeqBILDJdKm8/edit): card title, blurb, button, link, tags (from the Lists tab), sort order, show on home. Then run the 'Update site content' workflow (or wait for the hourly run). The Project tracker is a private status sheet and does not feed the site.

## Rules for any agent building a page

- Always start from `templates/project-page.html`, never from another project's page.
- If the design changes, change the template first, then update the pages. Do not fix one page on its own.
- Pages that need a sign-in put the sign-in link above the footer. nav.js rebuilds the footer, so anything placed inside it disappears.
- Check the finished page on the live URL: menu, logo, footer, Back link and Privacy link all work.
