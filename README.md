# Hand Gesture Music Player

A webcam-controlled music player built with a Python computer-vision backend and a React frontend. The app detects hand landmarks with MediaPipe, estimates how many fingers are raised, and maps those gestures to playback controls in a browser-based dashboard.

The current project feels like an upgraded prototype: the core gesture-to-playback loop is working, the frontend is visually polished, and the backend streams live hand-tracking data over Socket.IO. At the same time, a few pages are still demo-only, some files are legacy leftovers, and the repository still includes generated dependencies that should normally be ignored.

## What the project does

- Detects hands and finger counts from a webcam feed using OpenCV + MediaPipe
- Streams live camera frames and landmark data from Flask-Socket.IO to the frontend
- Plays local `.mp3` files from the backend `sounds/` folder
- Lets you control playback with gestures:
  - `1 finger` -> play
  - `2 fingers` -> pause
  - `3 fingers` -> next track
  - `4 fingers` -> previous track
- Shows a mirrored live webcam view with animated landmark overlays
- Includes an audio-reactive oscilloscope and theme switching in the UI
- Includes tutorial, analytics, login, signup, and profile pages for the broader product concept

## Tech stack

### Backend

- Python
- Flask
- Flask-SocketIO
- Flask-CORS
- OpenCV
- MediaPipe

### Frontend

- React
- Vite
- React Router
- Three.js via `@react-three/fiber` and `@react-three/drei`
- Recharts
- Socket.IO client

## Project structure

```text
.
├── backend
│   ├── app.py             # Current Flask + Socket.IO backend
│   ├── camera.py          # Webcam capture, hand tracking, finger counting
│   ├── main.py            # Older standalone pygame-based prototype
│   ├── requirements.txt
│   └── sounds/            # Sample MP3 files served by the backend
├── frontend
│   ├── package.json
│   ├── src
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   └── public/
└── README.md
```

## How it works

1. The backend opens the default webcam and processes frames with MediaPipe Hands.
2. For each frame, it estimates how many fingers are raised and gathers hand landmark coordinates.
3. The backend emits a `video_frame` Socket.IO event containing:
   - a compressed JPEG frame encoded as base64
   - the detected `fingerCount`
   - landmark coordinate data
4. The frontend listens to those events, renders the frame onto a canvas, draws mirrored landmarks, and updates the dashboard.
5. When the dashboard sees gesture counts `1` through `4`, it triggers audio controls using the browser audio element.

## Current status

### Working well

- Core hand-tracking flow is implemented in [`backend/camera.py`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/backend/camera.py) and streamed through [`backend/app.py`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/backend/app.py).
- The dashboard in [`frontend/src/pages/Dashboard.jsx`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/frontend/src/pages/Dashboard.jsx) is the main fully connected experience.
- The frontend production build succeeds with `npm run build`.

### Prototype or demo-only areas

- The analytics page uses hardcoded chart data and sample track names in [`frontend/src/pages/Analytics.jsx`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/frontend/src/pages/Analytics.jsx).
- Login and signup only navigate between pages; there is no authentication backend in [`frontend/src/pages/Login.jsx`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/frontend/src/pages/Login.jsx) and [`frontend/src/pages/Signup.jsx`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/frontend/src/pages/Signup.jsx).
- The profile page uses fixed user data and only changes themes locally in [`frontend/src/pages/Profile.jsx`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/frontend/src/pages/Profile.jsx).

### Rough edges to know about

- [`backend/main.py`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/backend/main.py) looks like an older prototype and references sound files that are not present in the current `backend/sounds/` folder.
- Backend and frontend URLs are hardcoded to `http://localhost:5000`, which is fine for local development but not deployment-friendly.
- The repo currently includes generated folders like `backend/venv/` and `frontend/node_modules/`, which makes the project heavier than necessary.
- `npm run lint` currently fails because of a few unused variables, context-export lint rules, and a React effect warning.
- The frontend build warns that the bundled JavaScript is quite large, so code-splitting would help performance.

## Setup

### Prerequisites

- Python 3.10+ recommended
- Node.js 18+ recommended
- A working webcam

### Backend setup

From the `backend/` directory:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

The backend starts on `http://localhost:5000`.

### Frontend setup

From the `frontend/` directory:

```bash
npm install
npm run dev
```

The frontend starts on the Vite dev server, usually `http://localhost:5173`.

## Usage

1. Start the backend.
2. Start the frontend.
3. Open the frontend in your browser.
4. Allow webcam access when prompted.
5. Use these gestures in front of the camera:

| Gesture | Action |
|---|---|
| 1 finger | Play |
| 2 fingers | Pause |
| 3 fingers | Next track |
| 4 fingers | Previous track |

## Music files

The app serves audio from [`backend/sounds`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/backend/sounds). To use your own music:

1. Add `.mp3` files to that folder.
2. Restart the backend if needed.
3. The frontend playlist endpoint will pick them up automatically.

Note: playlist ordering is simple filename sorting, so names like `music10.mp3` may appear before `music2.mp3`.

## Assessment

This is a strong portfolio-style project because it combines computer vision, real-time communication, browser audio, and an ambitious frontend presentation. The most valuable part is the live pipeline from webcam detection to in-browser playback control, and that part is implemented clearly enough to understand and extend.

The biggest gap is product completeness. The dashboard is real, but surrounding pages are mostly experience design rather than fully connected features. If you want to push this toward a more complete app, the next best improvements would be:

- remove committed `venv` and `node_modules`
- replace hardcoded localhost URLs with environment variables
- clean up lint issues
- retire or update the legacy `backend/main.py` script
- persist analytics and user data instead of using placeholders
- add deployment guidance and camera/audio permission notes

## Verification

The following checks were run during assessment:

- `npm run build` in [`frontend`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/frontend): passed
- `npm run lint` in [`frontend`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/frontend): failed with existing lint issues

## License

This repository includes a [`LICENSE`](/home/arunaviyer/Downloads/Hand-Gesture-Music-Player-main/LICENSE) file. Check that file for the project license terms.
