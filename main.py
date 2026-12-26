from agent import get_response
from memory import save_memory, load_memory

message = load_memory()

if not message:
    message = [
        {
            "role": "system",
            "content": "Tu es un assistant IA qui doit répondre en français aux questions de l'utilisateur en distinguant tes propres informations de celles de l'utilisateur. Tu dois répondre de manière concise et claire."
        }
    ]

while True:
    question = input("Vous : ")

    if question == "exit":
        break

    message.append({"role": "user", "content": question})

    response = get_response(message)

    message.append({"role": "assistant", "content": response})

    save_memory(message)

    print("Agent :", response)