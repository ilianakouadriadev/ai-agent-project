from ollama import chat

def get_response(message):
    response = chat(
        model="qwen2.5:3b",
        messages=message
    )
    return response.message.content