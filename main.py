from ollama import chat
import json

message = [{"role": "system", "content": "Tu es un assistant IA qui doit repondre en français aux question de l'utilisateur en distinguant tes propres informations de celles de l'utilisateur. Tu dois répondre de manière concise et claire."}]

try:
    with open("memory.json", "r") as fichier:
        donnees = json.load(fichier)
    message = donnees
except FileNotFoundError:
    print("Le fichier n'existe pas.")
while True:
    question = input("Vous : ")

    if question == "exit":
        break
    message.append({"role": "user", "content": question})


    response = chat(
        model="qwen2.5:3b",
        messages=message,
    )
    message.append({"role": "assistant", "content": response.message.content})
    with open("memory.json", "w") as fichier:
        json.dump(message, fichier, indent=4, ensure_ascii=False)

    print("Agent :", response.message.content)