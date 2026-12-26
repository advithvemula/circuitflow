# CircuitFlow

Web preview of CircuitFlow, an app for clone development boards, with the CirkitBot simulator inside.

- 3,900 boards and chips, each with a 3D model that turns and comes apart. 30 are drawn by hand. The rest are built from the board's name, maker, chip and sockets, so small details can differ from the real one.
- Flow, a small AI that runs inside the app. It answers questions about boards, writes and fixes code, and needs no internet or account.
- Graphics can be set to Max, Balanced or Light on the Home page. Without a graphics chip the app shows pictures.

Run it with `node server.js`, then open http://localhost:3000.

- `/` the preview
- `/api/boards?q=esp32` board search
- `/health` used by Render to check the server

## Desktop apps

The `desktop` folder is the CircuitFlow app for Windows. GitHub builds the installer when the version in `desktop/package.json` changes, and puts it under Releases.

To run it yourself: `cd desktop`, `npm install`, then `npm start`.

## Phone app

`/mobile` is a simpler version for phones. It can be added to the home screen and works offline.

## Credits

3D drawing uses [three.js](https://threejs.org) (MIT License).
