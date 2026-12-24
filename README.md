# AK & VS, INC. website

Static site for GitHub Pages at https://akvssupport.github.io: the company home page, plus a page, privacy policy and terms of use for each app.

| App | App page | Privacy policy (Play Console) | Terms of use |
| --- | --- | --- | --- |
| Hourfold | /hourfold/ | /hourfold/privacy.html | /hourfold/terms.html |
| Strumcheck | /strumcheck/ | /strumcheck/privacy.html | /strumcheck/terms.html |
| Solvade | /solvade/ | /solvade/privacy.html | /solvade/terms.html |
| Slowthumb | /slowthumb/ | /slowthumb/privacy.html | /slowthumb/terms.html |
| Spareknot | /spareknot/ | /spareknot/privacy.html | /spareknot/terms.html |
| Bellrow | /bellrow/ | /bellrow/privacy.html | /bellrow/terms.html |

- `404.html`: page-not-found screen
- `assets/`: styles and icons
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Languages

App pages are in English. Privacy policies and terms of use come in English, Spanish, German, French and Brazilian Portuguese, all on one page with an `EN | ES | DE | FR | PT` switcher. Slowthumb's, Strumcheck's and Spareknot's also come in Italian, Polish, Russian, Japanese, Korean and Indonesian. The address in Play Console stays the same for every language.

- `privacy.html#es` opens the Spanish text, `#de`, `#fr`, `#pt` and `#en` the others. Apps link to the language they are shown in.
- Without a language in the address, the browser's language decides, then English.
- To add the switcher to another app: load `assets/languages.js` in the page's `<head>`, then copy the `<nav class="languages">` block and the `<section class="language" id="…" lang="…">` blocks from `spareknot/privacy.html`. The styles are in `assets/site.css`.
- A page with more than these five languages lists all of its languages on the first line, as `spareknot/privacy.html` does: `<html lang="en" data-languages="de en es …">`. For a language that no page has yet, add its words to `assets/languages.js` and one line to the switcher styles in `assets/site.css`.
