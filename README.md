# Course Catalog — Setup Guide

This is a small, ready-to-use website: a homepage listing subjects, where
each one opens its own article page. Everything is plain HTML/CSS/JS —
no build tools, no installs, no command line needed.

**You only ever need to edit ONE file: `data.js`.** That's where every
subject's title, summary, and article text lives. `index.html` and
`article.html` just read from it automatically.

---

## Part 1 — Put it on the internet (GitHub Pages, free)

1. **Create a GitHub account** at [github.com](https://github.com/join) if
   you don't have one already (free).

2. **Create a new repository.**
   - Click the **+** in the top right → **New repository**.
   - Name it `yourusername.github.io` (replace `yourusername` with your
     actual GitHub username, exactly). This makes your site live at
     `https://yourusername.github.io`.
   - *(If you'd rather use a different name, that's fine too — see the
     note at the bottom about project sites.)*
   - Set it to **Public**, then click **Create repository**.

3. **Upload the files.**
   - On your new repository's page, click **Add file → Upload files**.
   - Drag in all 5 files from this project: `index.html`, `article.html`,
     `style.css`, `data.js`, and `README.md`.
   - Scroll down and click **Commit changes**.

4. **Turn on GitHub Pages.**
   - Go to the repo's **Settings** tab → **Pages** (left sidebar).
   - Under "Build and deployment", set **Source** to **Deploy from a
     branch**, branch **main**, folder **/(root)**. Save.
   - If your repo is named `yourusername.github.io`, this step is often
     already done for you.

5. **Wait about a minute**, then visit your site:
   - `https://yourusername.github.io` (if you used that repo name), or
   - `https://yourusername.github.io/repo-name` (if you used another name).

That's it — it's live, and free, for as long as you want.

---

## Part 2 — Add or edit a subject

You never need to create a new page. You just edit the list inside `data.js`.

1. In your GitHub repository, click on `data.js`.
2. Click the **pencil icon** (top right) to edit it.
3. Copy one whole block, from `{` down to the matching `},`, and paste it
   into the list (anywhere between the outer `[` and `]`).
4. Change the text inside your pasted copy:
   - `id` — a short one-word code, no spaces (e.g. `"fluid-mechanics"`).
     Must be different from every other subject's `id`.
   - `code` — a small label shown near the title (course code, category,
     anything you like).
   - `title` — the subject name.
   - `summary` — one sentence, shown on the homepage.
   - `readTime` — small text like `"5 min read"`.
   - `article` — the actual article text. You can use:
     - `<p>...</p>` for a paragraph
     - `<h3>...</h3>` for a subheading
     - `<ul><li>...</li><li>...</li></ul>` for a bullet list
     - `<strong>...</strong>` for bold text
     - `<a href="https://example.com">link text</a>` for a link
5. Scroll down, click **Commit changes**. Your site updates automatically
   within about a minute — no other steps needed.

To **remove** a subject, delete its whole `{ ... },` block the same way.

---

## Part 3 — Optional: change the look

All colors, fonts, and spacing are in `style.css`. The colors you'll most
likely want to tweak are right at the top of the file, under `:root`:

```css
--blueprint: #0f2a4a;   /* background color */
--brass: #c9a15a;       /* labels and catalog numbers */
--stamp: #d1584a;       /* links and buttons */
```

Change a hex code, commit, and the whole site updates.

---

## Note on repository names

If you name your repo something other than `yourusername.github.io`
(for example `course-catalog`), GitHub Pages will still work, but your
site's address will include that name: `yourusername.github.io/course-catalog`.
Either way is completely fine — it's just a naming choice.
