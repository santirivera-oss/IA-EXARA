from flask import Flask, request, jsonify
import ollama

app = Flask(__name__)

@app.route("/api/generate", methods=["POST"])
def generate():
    prompt = request.json.get("prompt", "")
    try:
        response = ollama.chat(model="gemma", messages=[{"role": "user", "content": prompt}])
        if "message" in response and "content" in response["message"]:
            content = response["message"]["content"]
        else:
            content = str(response)
        return jsonify({"response": content})
    except Exception as e:
        return jsonify({"response": f"⚠️ Error: {e}"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
