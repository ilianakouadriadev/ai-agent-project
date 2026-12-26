import json

def save_memory(message):
    with open("memory.json", "w") as fichier:
        json.dump(message, fichier, indent=4, ensure_ascii=False)

def load_memory():
    try:
        with open("memory.json", "r") as fichier:
            donnees = json.load(fichier)
        return donnees
    except FileNotFoundError:
        print("Le fichier n'existe pas.")
        return []