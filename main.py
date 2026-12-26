from ollama import chat
message = [{"role": "system", "content": "Tu es un assistant IA qui doit repondre en français aux question de l'utilisateur en distinguant tes propres informations de celles de l'utilisateur. Tu dois répondre de manière concise et claire."}]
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

    print("Agent :", response.message.content)