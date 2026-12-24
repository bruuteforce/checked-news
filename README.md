# checked-news

A static news page: every item traces to a primary document, or to two independent outlets that agree. `index.html` is the page; `app.js`, `app.css` and `fonts/` are its assets. There is no build step.

## Publish it

From this folder:

```sh
git init -b main
git add -A
git commit -m "Publish checked-news"
git remote add origin git@github.com:YOUR-USERNAME/checked-news.git
git push -u origin main
```

Create the repository on GitHub first, public and empty (no README, no .gitignore), so the push has somewhere to go.

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save.**

The page goes live a minute or so later at:

```
https://YOUR-USERNAME.github.io/checked-news/
```

`.nojekyll` is included so Pages serves the files as they are.
