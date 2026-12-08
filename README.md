# Dream Parking 3D – iPhone app

This folder builds the App Store version of Dream Parking 3D on Codemagic (no Mac needed).

- `www/index.html` – the game (offline, haptics, on-device saving, Google AdMob ads)
- `codemagic.yaml` – cloud build settings. Change the two lines marked CHANGE ME to your bundle ID.
  The three ADMOB_ lines hold Google's test ad IDs; replace them with your own AdMob IDs for the App Store release.
- `assets/` – app icon and launch screen

The developer website (privacy policy and app-ads.txt) is in the separate website package.
