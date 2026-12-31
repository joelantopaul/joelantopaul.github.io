# Joel Anto Paul

Personal academic homepage for [joelantopaul.github.io](https://joelantopaul.github.io/). All assets are local. No build step is needed.

GitHub Pages publishes this website from the root of the `main` branch in `joelantopaul/joelantopaul.github.io`.

## Edit and preview

- Edit `index.html` to change the bio, education, links, and research. Search for `2609.37924` to update both TADM links and its BibTeX URL.
- Edit `style.css` to change layout and typography. The portrait framing is set by the `.portrait img` rule.
- Edit `site.js` for citation controls. The summaries use native HTML disclosure elements.
- To replace the CV, use the same filename, `Joel-Anto-Paul-CV.pdf`, or update the link in `index.html`.
- To preview, open `index.html` in a browser. To test clipboard access over localhost, run `python3 -m http.server 8000 --bind 127.0.0.1` in the extracted folder and visit [localhost](http://127.0.0.1:8000/).
- Commit further updates to the publishing branch. GitHub Pages will republish the site.

The included font licences are in `fonts/`. The optional hidden file `.nojekyll` tells GitHub to serve the static files directly.

[GitHub Pages documentation](https://docs.github.com/en/pages/quickstart)
