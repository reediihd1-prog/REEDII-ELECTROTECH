# Reedii ElectroTech Website

Responsive bilingual (English / Afaan Oromoo) website built with plain HTML, CSS and JavaScript.

## Files
- `index.html` - website structure and content
- `style.css` - responsive desktop, tablet and mobile design
- `app.js` - language switch, service search, theme toggle, Telegram contact, share and quick-help demo

## Run locally
Open `index.html` in a browser.

## Publish with GitHub Pages
1. Extract the ZIP.
2. Upload `index.html`, `style.css`, `app.js` and this README to the root of your GitHub repository.
3. In GitHub, open **Settings → Pages**.
4. Select **Deploy from a branch**, choose your main branch and `/ (root)`, then save.

## Important setup notes
- Telegram contact opens a Telegram chat link. The customer chooses and sends the message.
- The included quick-help panel is a local demo, not a live AI service.
- To enable real AI and web search, create a secure backend (for example Firebase Cloud Functions) and connect it to a provider API. Do not put private API keys in `app.js` or any browser code.
- Firebase authentication, database, push notifications and customer-account storage require project credentials and security rules; they are not falsely presented as active in this static starter.
- Update the displayed email or contact details in `index.html` if they change.
