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
| Cadencue | /cadencue/ | /cadencue/privacy.html | /cadencue/terms.html |
| Roulaire | /roulaire/ | /roulaire/privacy.html | /roulaire/terms.html |

Bellrow, Cadencue and Roulaire also have a help page: /bellrow/help.html, /cadencue/help.html, /roulaire/help.html

- `404.html`: page-not-found screen
- `assets/`: styles and icons
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Languages

App pages are in English. The privacy policies and terms of use of Slowthumb, Strumcheck, Spareknot, Bellrow, Cadencue and Roulaire and the help pages of Bellrow, Cadencue and Roulaire come in 11 languages, all on one page with a switcher: German, English, Spanish, French, Indonesian, Italian, Japanese, Korean, Polish, Brazilian Portuguese and Russian. Those of Hourfold and Solvade are in English. The address in Play Console stays the same for every language.

- `privacy.html#es` opens the Spanish text, `#de`, `#en`, `#fr`, `#id`, `#it`, `#ja`, `#ko`, `#pl`, `#pt` and `#ru` the others. Apps link to the language they are shown in.
- Without a language in the address, the browser's language decides, then English.
- To add the switcher to another app: load `assets/languages.js` in the page's `<head>`, list the languages of the page on its first line, as in `<html lang="en" data-languages="de en es …">`, then copy the `<nav class="languages">` block and the `<section class="language" id="…" lang="…">` blocks from `spareknot/privacy.html`. The styles are in `assets/site.css`.
- For a language that no page has yet, add its words to `assets/languages.js` and one line to the switcher styles in `assets/site.css`.
- Keep an app's legal texts the same on the website and in the app: change both together, with the same effective date.
