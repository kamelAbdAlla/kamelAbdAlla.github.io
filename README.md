# Kamel Abdalla portfolio

A static site. No build step and nothing to install.

    index.html      the six views: Home, OnyxNode, Experience, Projects, Skills, Credentials
    css/style.css   colors and layout
    js/main.js      views, role switch, project filter, skill proof, alert walkthrough, contact
    assets/         logo, tab icon, fonts (with their licenses)

## Links to send recruiters
    https://kamelabdalla.github.io/#soc   opens tailored for security roles
    https://kamelabdalla.github.io/#ai    opens tailored for AI roles

## Phone number
It appears after a visitor clicks "Show phone" and goes away with "Hide phone". To remove it
completely, delete the `phone` button in `index.html` and the block that uses it in `js/main.js`.
Anyone who reads the code of a public repository can still see it until you do.

## Before you deploy
Open `index.html`, search for `TODO` and put your full LinkedIn address on the line below it.

## Preview on your computer
    python -m http.server 8000
Then open http://localhost:8000

## Deploy to GitHub Pages
1. On GitHub, create an empty public repository named `kamelAbdAlla.github.io` (no README).
2. Open a terminal in this folder and run:

        git init -b main
        git add .
        git commit -m "Add portfolio"
        git remote add origin https://github.com/kamelAbdAlla/kamelAbdAlla.github.io.git
        git push -u origin main

3. In the repository, go to Settings, then Pages. Under "Build and deployment" choose
   "Deploy from a branch", branch `main`, folder `/ (root)`, and save.

After a few minutes the site is at https://kamelabdalla.github.io

If you already have a repository with that name, do not force push over it. Use a new one
called `portfolio` instead (change the remote address to match). The site will then be at
https://kamelabdalla.github.io/portfolio

## Other option
Drag this folder onto https://app.netlify.com/drop
