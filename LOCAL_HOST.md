# Local, offline website

This repository includes a self-contained static version of all three pages.
It needs only Python; once the files are on the computer, it does not download
fonts, images, scripts or packages.

## Windows steps

1. Open PowerShell.
2. Move into the folder that contains `start_local.py` (the repository root):

   ```powershell
   cd "C:\path\to\Safety-Innovators"
   ```

3. Start the local server:

   ```powershell
   python start_local.py
   ```

   If `python` is not recognised, try `py start_local.py`.

4. Keep that PowerShell window open and open the printed homepage URL:
   `http://127.0.0.1:8000/`

   Direct project URLs are:

   - `http://127.0.0.1:8000/projects/smart-slip-alert/`
   - `http://127.0.0.1:8000/projects/smart-river-buoy/`

You can also double-click `start-local.bat`; it performs steps 2–3 for you.
To stop the server, return to PowerShell and press `Ctrl+C`.

## What works offline

The organisation homepage, both project sites, supplied photos, DUSTSTORM,
trash assets, health bar, leaderboard and normal browser interactions work
without internet. SlipBot switches to its built-in demo reply when the online
AI service cannot be reached.

The protected SlipBot activity dashboard is a server feature. It requires the
Flask backend and its environment variables, and the real AI replies require
an internet connection/API key; the static launcher intentionally does not
pretend those features are available offline.

