# Local, offline website

The complete static site can be run without internet access. Python's built-in
HTTP server is the only requirement.

From this folder, run:

```powershell
python start_local.py
```

Then open `http://127.0.0.1:8000/`.

Direct project URLs:

- `http://127.0.0.1:8000/projects/smart-slip-alert/`
- `http://127.0.0.1:8000/projects/smart-river-buoy/`

On Windows, double-click `start-local.bat` instead. The pages, supplied images,
DUSTSTORM game, leaderboard, and other browser interactions work locally.
SlipBot automatically uses a small offline demo response when the local site
cannot reach the online AI service. The protected activity dashboard still
requires the backend server and its environment variables, so it is not
available from the static offline launcher.

