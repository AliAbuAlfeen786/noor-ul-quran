NOOR-UL-QURAN — Android installable app starter

WHAT IS INCLUDED
- Mobile-first Quran reading interface
- Arabic Quran text and Urdu Jalandhry translation loaded from AlQuran Cloud API
- Surah list (114 surahs)
- Search by English name, Arabic name, or surah number
- Local bookmarks (saved on the device/browser)
- Dark mode
- Basic PWA manifest and service worker

IMPORTANT
This is an installable web app (PWA), not a compiled APK and not a Kodular .aia project.
To install it on Android:
1. Upload the contents of this folder to an HTTPS host (for example, GitHub Pages).
2. Open the hosted address in Chrome on Android.
3. Open Chrome menu (⋮) and choose "Install app" or "Add to Home screen".

INTERNET / QURAN CONTENT
The app currently fetches Quran text and Urdu translation from:
https://api.alquran.cloud/
Internet is required to load the surah list and verses. The service worker caches the app shell only; it does not yet provide full offline Quran content.
Please verify Quran text and translation with a trusted printed Mushaf / scholar before public distribution. Do not edit Arabic text casually.

NEXT DEVELOPMENT STEPS
- Add recitation audio with a reciter selector
- Add complete offline Quran data after verifying licensing and source integrity
- Add app icon and splash screen
- Test on multiple Android devices and screen sizes
- Consider a native Android wrapper / APK build if Play Store distribution is required
