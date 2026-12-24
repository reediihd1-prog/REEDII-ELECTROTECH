# Reedii ElectroTech Website

Website starter kan Afaan Oromoo fi English, mobile-friendly, qabu.

## Faayiloota
- `index.html` - fuula website
- `style.css` - dizaayinii responsive
- `app.js` - interaction, Firebase Authentication, Firestore, booking fi product list
- `firestore.rules` - security rules jalqabaa

## Akka jalqabdu
1. ZIP kana baasi (extract).
2. `app.js` bani; `firebaseConfig` keessatti odeeffannoo Firebase Web App kee galchi.
3. Firebase Console keessatti Authentication > Sign-in method > Email/Password enable godhi.
4. Firestore Database uumi; `firestore.rules` keessa jiru rules keessatti maxxansi.
5. Website static hosting irratti maxxansi (Firebase Hosting, Netlify ykn GitHub Pages).
6. `index.html` kallattiin double-click gochuun module imports browser tokko tokko keessatti hin hojjetu; local server ykn hosting fayyadami.

## Firebase collections
- `products`: fields `name`, `description`, `category`, `price`, `createdAt`
- `repairRequests`: fields `name`, `phone`, `device`, `details`, `status`, `createdAt`

## Barbaachisaa: Admin fi nageenya
Kun starter project dha, admin dashboard guutuu miti. Product management fi repair-request management admin-only gochuuf Firebase Authentication custom claims / role-based rules qindeessuun barbaachisa. `firestore.rules` keessatti write permission public hin banamin. API keys Firebase web config keessatti mul'achuun isaa normal dha; garuu database rules sirrii ta'uu qabu. Password ykn private key koodii keessatti hin kaa'in.

## Odeeffannoo daldalaa
- Maqaa: Reedii ElectroTech
- Teessoo: Nageellee Manya, Ethiopia
- Bilbila: +251 940 079 701
- Email: reedielectrotach@gmail.com

## Wantoota itti aanan
- Firebase config kee galchuu
- Admin role fi admin dashboard nageenya qabu ijaaruu
- Suuraa/logo daldalaa kee dabaluu
- Product data fi gatii dhugaa galchuu
