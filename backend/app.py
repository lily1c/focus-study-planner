from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app)

preferences_db = {}  # Simple in-memory storage

# Preferences endpoints
@app.route("/preferences", methods=["POST"])
def save_preferences():
    data = request.get_json()
    preferences_db["default_user"] = data
    return jsonify({"status": "ok"}), 200

@app.route("/preferences", methods=["GET"])
def get_preferences():
    return jsonify(preferences_db.get("default_user", {})), 200

# Sessions endpoint
sessions_db = [
    {"task": "Reading", "focus": 7, "mood": 6, "stress": 4, "timestamp": datetime.now().isoformat()},
    {"task": "Coding", "focus": 9, "mood": 8, "stress": 3, "timestamp": datetime.now().isoformat()},
]

@app.route("/sessions", methods=["GET"])
def get_sessions():
    return jsonify(sessions_db)

if __name__ == "__main__":
    app.run(debug=True)
