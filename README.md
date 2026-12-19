# Alia Afifah's Portfolio

A static website (HTML, CSS and JavaScript only). There is no server, database or form, so there is very little to attack.

## Folder layout

```
index.html          the page
css/style.css       all styling
js/main.js          interactivity, and your details and project text (CONFIG and PROJECTS at the top)
js/theme.js         applies the saved light or dark theme before the page paints
favicon.svg         browser tab icon
404.html            page shown for broken links
robots.txt          lets search engines index the site
images/profile.jpg  your photo (you add this)
images/projects/    project images (you add these)
```

## Add your images

Save each file with exactly these names. If a file is missing, the card shows its coloured tint and icon instead, so nothing looks broken.

| File | Used for |
| --- | --- |
| `images/profile.jpg` | Hero photo. Portrait, about 800 x 1000 px |
| `images/projects/deepfake.jpg` | Deepfake Facial Image Detection |
| `images/projects/shopee.jpg` | Shopee Sentiment Analysis |
| `images/projects/terralux.jpg` | TerraLux |
| `images/projects/kidtrace.jpg` | KidTrace AI |

Project images: landscape, about 1200 x 750 px (16:10), JPG or WebP, **under 300 KB each**. Use a screenshot, a photo of the circuit or a poster.
For the deepfake project, use a diagram or a title slide and leave out real people's faces and results until the project is finished.

To use a different file type (for example `.png`), change the extension in the `projImg` function in `js/main.js`.

## Check it on your computer

Open the folder in VS Code and use the Live Server extension (Go Live). Opening `index.html` by double-clicking also works for a quick look, but the security policy behaves more like the real site when served.

## Deploy on GitHub Pages

1. Turn on two-factor authentication on your GitHub account (Settings, Password and authentication). Do this first, because an account takeover is the most likely way a personal site gets defaced.
2. Create a **public** repository named `YOUR-USERNAME.github.io`. This gives the clean address `https://YOUR-USERNAME.github.io`. The 404 page also assumes this setup.
3. Upload the contents of this folder (the files themselves, not a folder containing them). With Git:
   ```
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
   git push -u origin main
   ```
4. In the repository, open Settings, then Pages. Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
5. Wait a minute or two, then open your address. Back in Settings, Pages, tick **Enforce HTTPS**.
6. Put the live address in your LinkedIn profile and CV.

## Security

Built in:
- **Content Security Policy** in `index.html`. The page only runs its own scripts, loads fonts from Google Fonts, and cannot send data anywhere (`connect-src 'none'`). This blocks most injected-script attacks.
- No inline scripts, no inline event handlers, no forms, no cookies, no third-party scripts, no login and no stored user data.
- External links open with `rel="noopener"`.
- HTTPS is provided by GitHub Pages.

You should do:
- **Do not commit** your CV, phone number, home address, referee details, passwords, API keys or any `.env` file. The repository is public and Git keeps history, so a file you delete later can still be found. The included `.gitignore` already skips PDF and Word files. Check what you are committing with `git status` before each push.
- Your email address is in `js/main.js` and visible to anyone, including spam bots. This is normal for a portfolio. If spam becomes a problem, remove the email and keep only the LinkedIn link.
- Keep the repository free of anything you would not show an employer, including old drafts.
- Never put real faces, personal data or unpublished thesis results in project images.

Limits you cannot change on GitHub Pages:
- It cannot send custom security headers, so the policy is set in a `<meta>` tag. That covers script injection but cannot stop other sites from embedding your page in a frame. For a static portfolio the risk is low.

## High traffic

- GitHub Pages serves your files through a content delivery network, so there is no server of yours to overload. A static page handles a sudden spike (for example a post that goes viral) without any setup.
- GitHub's published limits for Pages: the site should stay under **1 GB**, with a soft bandwidth limit of about **100 GB per month** and 10 builds per hour. A page this size would need hundreds of thousands of visits to reach that, as long as images stay small.
- Keep images small. They are the heaviest part of the site. They already load lazily.
- No tool can fully stop a determined attack on any site. Here GitHub absorbs the traffic and you have no login or database to protect, which makes your site a poor target.
- Later, if you buy a custom domain, you can put Cloudflare's free plan in front for extra protection and security headers.

## Before you publish

- [ ] Real photo in `images/profile.jpg` and project images added
- [ ] Email, LinkedIn and dates checked in `js/main.js`
- [ ] Project text checked, and nothing about the FYP results included yet
- [ ] No CV, phone number, address or referee details in the folder
- [ ] Two-factor authentication on GitHub
- [ ] Site opened on your phone after deploying
