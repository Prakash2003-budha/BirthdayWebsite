# Happy Birthday, Melina 💌

A little interactive birthday website — countdown to August 18th, flip cards, a photo gallery, and a gift box that reveals a letter.

## 1. Add your real photos

Open the `images` folder. Right now it has 12 placeholder pictures named `photo1.jpg` through `photo12.jpg`.

- Just **replace each placeholder file** with a real photo, keeping the exact same filename (`photo1.jpg`, `photo2.jpg`, etc.) — the site will pick them up automatically.
- Want fewer or more photos? Open `script.js`, find the `PHOTOS` list near the top, and delete or add lines. Each line points to a filename and a little caption:
  ```js
  { src: "images/photo1.jpg", caption: "one of my favorites" },
  ```

## 2. Personalize the words

Still in `script.js`, near the top, there are three clearly marked sections:

1. **`REASONS`** — the flip-card messages. Edit these to be about her, specifically.
2. **`PHOTOS`** — the captions under each photo (see above).
3. **`LETTER`** — the big message revealed when the gift box is opened. This is the most important one — make it personal.

You don't need to know how to code to edit these — just change the text between the quotes, keep the commas, and save.

## 3. Preview it before publishing

Just double-click `index.html` to open it in your browser and see how it looks.

## 4. Host it on GitHub Pages (free)

1. Create a new repository on GitHub (e.g. `melina-birthday`). Make it public.
2. Upload all the files in this folder (`index.html`, `style.css`, `script.js`, the `images` folder, this README) to the repository — either by dragging them into the GitHub web UI ("Add file" → "Upload files") or with git:
   ```bash
   git init
   git add .
   git commit -m "birthday site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/melina-birthday.git
   git push -u origin main
   ```
3. On GitHub, go to your repo → **Settings** → **Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`. Save.
5. Wait ~1 minute, then refresh — GitHub will show you the live link, something like:
   ```
   https://YOUR-USERNAME.github.io/melina-birthday/
   ```
6. Send her that link on August 18th 🎉

## Notes

- The countdown automatically points at the next upcoming August 18th, so the site stays correct year after year.
- Everything is plain HTML/CSS/JS — no build step, no dependencies to install.
- If you want to change colors, look at the `:root` section at the top of `style.css`.
