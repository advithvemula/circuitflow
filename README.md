# CircuitFlow

Web preview of CircuitFlow, an app for clone development boards, with the CirkitBot simulator inside.

Run it with `node server.js`, then open http://localhost:3000.

- `/` the preview
- `/api/boards?q=esp32` board search
- `/health` used by Render to check the server

## Desktop apps

The `desktop` folder is the CircuitFlow app for Windows. GitHub builds the installer when the version in `desktop/package.json` changes, and puts it under Releases.

To run it yourself: `cd desktop`, `npm install`, then `npm start`.

## Phone app

`/mobile` is a simpler version for phones. It can be added to the home screen and works offline.
