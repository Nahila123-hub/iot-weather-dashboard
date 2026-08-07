from flask import Flask, jsonify, send_from_directory
import requests

app = Flask(__name__)

CHANNEL_ID = "3447877"
READ_API_KEY = "UQT1KFCC0LK9AO05"

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/api/weather")
def weather():
    url = (
        f"https://api.thingspeak.com/channels/"
        f"{CHANNEL_ID}/feeds.json"
        f"?api_key={READ_API_KEY}&results=20"
    )

    response = requests.get(url, timeout=10)
    return jsonify(response.json())


if __name__ == "__main__":
    app.run(debug=True, port=5000)