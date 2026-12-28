# Aflah Quran Academy website

## Google Sheet connect karna
1. Nayi Google Sheet banayein; URL se ID copy karein (/d/ aur /edit ke darmiyan).
2. Extensions > Apps Script; backend/Code.gs ka code paste karein.
3. Project Settings > Script Properties: SPREADSHEET_ID = aap ki ID.
4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
5. /exec URL js/config.js ke scriptUrl mein lagayein.
Code badalne par: Manage deployments > Edit > New version.

## Website online karna
Poora folder Netlify Drop, GitHub Pages ya kisi hosting par upload karein.

## Folder structure
index.html; css/style.css; js/ (config, main, enrollment); backend/Code.gs; images/

## Aap ne dene hain
- images/logo.webp
- Terms aur Privacy draft ki manzoori
- images/: hero.webp (1920x1080 behtar), m.webp, mufti-umar.webp, favicon.webp
- config.js: social links, download link, verified results, students (ijazat ke saath)

## Testing checklist
- [ ] Test enrollment bhejein; "Students" sheet mein row aur same ID check karein
- [ ] Mobile (320px, 375px), tablet, desktop layout aur menu
- [ ] Aflah AI button new tab mein poori website kholta hai
- [ ] WhatsApp, download aur social links
- [ ] Browser console mein koi error nahi
