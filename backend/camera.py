import cv2
import mediapipe as mp
import base64
import time
import threading

mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    model_complexity=0,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)

camera_instance = None
camera_lock = threading.Lock()
running = False

def get_camera():
    global camera_instance
    if camera_instance is None:
        camera_instance = cv2.VideoCapture(0)
    return camera_instance

def release_camera():
    global camera_instance
    if camera_instance is not None:
        camera_instance.release()
        camera_instance = None

def generate_frames(socketio):
    global running
    with camera_lock:
        if running:
            return
        running = True
    
    cap = get_camera()
    while running:
        success, image = cap.read()
        if not success:
            time.sleep(0.1)
            continue
        
        # Process MediaPipe
        image.flags.writeable = False
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        results = hands.process(image_rgb)
        
        # Calculate finger count
        fingerCount = 0
        landmarks_data = []
        
        if results.multi_hand_landmarks:
            for hand_landmarks in results.multi_hand_landmarks:
                handIndex = results.multi_hand_landmarks.index(hand_landmarks)
                handLabel = results.multi_handedness[handIndex].classification[0].label
                handLandmarks = []

                for landmarks in hand_landmarks.landmark:
                    handLandmarks.append({"x": landmarks.x, "y": landmarks.y, "z": landmarks.z})
                
                landmarks_data.append({"label": handLabel, "points": handLandmarks})

                # Finger counting logic
                if handLabel == "Left" and handLandmarks[4]["x"] > handLandmarks[3]["x"]:
                    fingerCount += 1
                elif handLabel == "Right" and handLandmarks[4]["x"] < handLandmarks[3]["x"]:
                    fingerCount += 1

                if handLandmarks[8]["y"] < handLandmarks[6]["y"]:
                    fingerCount += 1
                if handLandmarks[12]["y"] < handLandmarks[10]["y"]:
                    fingerCount += 1
                if handLandmarks[16]["y"] < handLandmarks[14]["y"]:
                    fingerCount += 1
                if handLandmarks[20]["y"] < handLandmarks[18]["y"]:
                    fingerCount += 1

        # Instead of sending a raw frame (which uses high bandwidth and might throttle),
        # we compress it.
        # Resize to smaller resolution to save socket bandwidth if necessary
        # image = cv2.resize(image, (640, 480))
        ret, buffer = cv2.imencode('.jpg', image, [cv2.IMWRITE_JPEG_QUALITY, 60])
        if ret:
            frame_base64 = base64.b64encode(buffer).decode('utf-8')
            socketio.emit('video_frame', {
                'frame': f"data:image/jpeg;base64,{frame_base64}",
                'fingerCount': fingerCount,
                'landmarks': landmarks_data
            })
        
        time.sleep(0.04) # cap around 25 fps

def stop_camera():
    global running
    running = False
    release_camera()
