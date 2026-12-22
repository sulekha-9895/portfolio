# React Developer Portfolio

## Setup
1. Extract this folder.
2. Open the extracted `react-developer-portfolio` folder in VS Code.
3. Open Terminal in that folder.
4. Run `npm.cmd install` (PowerShell users can use this command if `npm` is blocked by execution policy).
5. Run `npm.cmd run dev` and open the localhost URL shown in the terminal.

## Personalize your details
Open `src/App.jsx` and edit the `profile` object near the top. Update your name, email, LinkedIn URL, GitHub URL and other profile details.

## Add your photo and CV
- Copy your professional portrait into `public/profile.jpg`.
- Copy your CV PDF into `public/Suluu-CV.pdf`.
- If the `public` folder does not exist, create it in the project root (same level as `src`).
- Keep the filenames exactly as shown, or update `photo` and `resume` in the profile object.

## Add your project links
In the `projects` array in `src/App.jsx`, add your actual repository URL to each project's `github` field. Do not leave placeholder URLs.

## Contact form note
The form opens the visitor's default email app with their message prepared. It does not send/store messages on a server. To receive messages without requiring the visitor's email app, connect a form service or backend later.
