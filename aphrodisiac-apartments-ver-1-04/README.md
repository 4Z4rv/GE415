# Aphrodisiac Apartment ~Tenant Domination by Lewd House Rules~ — English Translation Patch (v1.04)

[![Support me on Ko-fi](https://storage.ko-fi.com/cdn/brandasset/v2/support_me_on_kofi_blue.png)](https://ko-fi.com/linandino)

This repository contains the English translation patch for *Aphrodisiac Apartment ~Tenant Domination by Lewd House Rules~* (`催淫アパート～催淫居住規則による住民支配～`, **ver.1.04**, RPG Maker MZ).

---

## How to Apply Patch

1. Make sure you have extracted your copy of the original Japanese game (**ver.1.04**, containing `Game.exe`).
2. Download the latest patch from this repository:
   * Click **Code** $\rightarrow$ **Download ZIP** (or clone the repository).
3. Extract all patch files directly into your main game directory (next to `Game.exe`), choosing **Overwrite / Replace** when prompted.
4. Launch `Game.exe` directly and enjoy the game in English!

---

## Auto-Updating (GameUpdate)

You can automatically update your translation patch whenever a new version is released without re-downloading manually:

* **Windows**: Double-click **`GameUpdate.bat`** in the game folder.
* **Linux / Steam Deck**: Run **`GameUpdate_linux.sh`** in a terminal or via your desktop launcher.

---

## Included in this Patch

* **`data/`**: Translated RPG Maker MZ game data (`Actors.json`, `Classes.json`, `CommonEvents.json`, `Enemies.json`, `Items.json`, `Map*.json`, `MapInfos.json`, `System.json`, `Troops.json`).
* **`img/`**: Translated title screen and UI/event picture graphics (`img/titles1/`, `img/pictures/`).
* **`js/plugins.js` & `js/plugins/`**: Updated plugin configuration, `Linandino_TitleKofi.js` (title Ko-fi button, dialogue font sizing, bitmap pixel guard), and `TranslationUpdateCheck.js` (in-game update notifier).
* **`index.html` & `package.json`**: Localized game window and page title.
* **`Please Read This First (Full Version).txt`**: Translated original developer readme and credits.
* **`gameupdate/`**: Auto-updater scripts and repository configuration (`patch-config.txt`).
* **`GameUpdate.bat` / `GameUpdate_linux.sh`**: One-click patch updater.

---

## Troubleshooting

* **`GameUpdate.bat` closes immediately or fails to update**:
  1. Ensure your game folder path does not contain special characters where possible.
  2. Ensure you have write permissions in your game folder (avoid installing directly inside `C:\Program Files\` without administrator rights).
  3. Auto-update queries GitGud (`gitgud.io`) to check for updates; ensure your internet connection allows access to `gitgud.io`.
  4. On Linux / Steam Deck, ensure `git` and `curl` are installed if prompted by the script.
