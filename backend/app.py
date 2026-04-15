import os
import threading
from flask import Flask, jsonify, send_from_directory
from flask_socketio import SocketIO
from flask_cors import CORS
from camera import generate_frames, stop_camera

app = Flask(__name__, static_folder='sounds')
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='threading')

@app.route('/sounds/<path:filename>')
def serve_sounds(filename):
    return send_from_directory(app.static_folder, filename)

@app.route('/api/playlist')
def playlist():
    try:
        files = [f for f in os.listdir(app.static_folder) if f.endswith('.mp3')]
        files.sort()
        return jsonify({"songs": files})
    except Exception as e:
        return jsonify({"songs": [], "error": str(e)})

@socketio.on('connect')
def test_connect():
    print('Client connected')
    thread = threading.Thread(target=generate_frames, args=(socketio,), daemon=True)
    thread.start()

@socketio.on('disconnect')
def test_disconnect():
    print('Client disconnected')
    # For a robust multi-client we might manage ref counts, but for a local 
    # music player we just stop the camera thread on disconnect.
    stop_camera()

if __name__ == '__main__':
    socketio.run(
        app,
        host='0.0.0.0',
        port=5000,
        debug=True,
        use_reloader=False,
        allow_unsafe_werkzeug=True,
    )
