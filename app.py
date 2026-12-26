from flask import Flask, render_template, request, jsonify
from agent import get_response
from memory import save_memory, load_memory

app = Flask(__name__)

SYSTEM_PROMPT = (
    "Tu es Pinky AI, un assistant IA qui répond en français. "
    "Tu distingues tes informations de celles de l'utilisateur. "
    "Tu réponds de manière claire, concise et bienveillante."
)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat_api():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Requête invalide"}), 400

    question = data.get("message", "")

    if not isinstance(question, str) or not question.strip():
        return jsonify({"error": "Message vide ou invalide"}), 400

    message = load_memory()

    if message and message[0]["role"] == "system":
        message[0]["content"] = SYSTEM_PROMPT
    else:
        message.insert(0, {
            "role": "system",
            "content": SYSTEM_PROMPT
        })

    message.append({
        "role": "user",
        "content": question
    })

    response = get_response(message)

    message.append({
        "role": "assistant",
        "content": response
    })

    save_memory(message)

    return jsonify({
        "response": response
    })