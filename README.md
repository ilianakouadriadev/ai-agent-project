# 🌸 Pinky AI

Pinky AI est un assistant conversationnel basé sur l'intelligence
artificielle, développé en Python et accessible depuis une interface
web personnalisée.

Ce projet personnel a pour objectif de découvrir et de comprendre
le fonctionnement des agents IA, de la gestion de la mémoire
à l'intégration de modèles de langage locaux.

<img width="1499" height="863" alt="Capture d’écran 2026-12-26 à 18 25 59" src="https://github.com/user-attachments/assets/1c28542d-43c0-4cfb-8138-cb59955d567d" />


## Fonctionnalités

- Interface web personnalisée.
- Intelligence artificielle locale avec Ollama.
- Conversation avec le modèle Qwen 2.5.
- Personnalisation du comportement de l'assistant.
- Mémoire persistante au format JSON.
- Affichage des réponses en Markdown.
- Affichage des formules mathématiques en LaTeX.
- Communication entre le frontend et le backend via une API.
- Fonctionnement local sans API IA payante.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Python | Logique applicative |
| Flask | Backend et API |
| Ollama | Exécution locale du modèle IA |
| Qwen 2.5 3B | Modèle de langage |
| HTML | Structure de l'interface |
| CSS | Design |
| JavaScript | Interactions et requêtes HTTP |
| JSON | Stockage de la mémoire |
| KaTeX | Affichage des mathématiques |
| Marked.js | Interprétation du Markdown |
| DOMPurify | Sécurisation du HTML |
| Git et GitHub | Gestion de versions |

## Architecture du projet

Le projet applique le principe de responsabilité unique
(Single Responsibility Principle) afin de séparer les différentes
responsabilités de l'application.

```text
ai-agent-project/
├── app.py
├── main.py
├── agent.py
├── memory.py
├── requirements.txt
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   ├── script.js
│   ├── katex/
│   └── libs/
├── .gitignore
└── README.md
```

- `app.py` : serveur Flask et gestion des routes API.
- `main.py` : version conversationnelle dans le terminal.
- `agent.py` : communication avec le modèle IA.
- `memory.py` : sauvegarde et chargement de la mémoire.
- `templates/` : structure HTML.
- `static/` : ressources graphiques et JavaScript.

## Installation

### 1. Cloner le projet

```bash
git clone https://github.com/ilianakouadriadev/ai-agent-project.git
cd ai-agent-project
```

### 2. Créer un environnement virtuel

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Installer les dépendances

```bash
python -m pip install -r requirements.txt
```

### 4. Installer Ollama

Télécharger Ollama depuis :

https://ollama.com/download

Lancer Ollama puis télécharger le modèle :

```bash
ollama pull qwen2.5:3b
```

### 5. Lancer Pinky AI

```bash
python -m flask --app app run --port 8000
```

Ouvrir ensuite dans un navigateur :

http://127.0.0.1:8000

## Confidentialité

Le modèle IA fonctionne localement sur l'ordinateur.

Les conversations sont enregistrées dans un fichier `memory.json`.
Ce fichier est exclu du dépôt Git afin de préserver les données
personnelles de l'utilisateur.

## Évolutions envisagées

- [x] Connexion à un modèle IA local
- [x] Mémoire conversationnelle
- [x] Mémoire persistante
- [x] Interface web
- [x] Intégration Markdown
- [x] Affichage des formules mathématiques
- [ ] Historique visible des conversations
- [ ] Gestion de plusieurs conversations
- [ ] Intégration d'outils de calcul
- [ ] Analyse de documents
- [ ] Personnalisation avancée de l'assistant
- [ ] Système multi-agents

## Limites actuelles

Pinky AI est un assistant conversationnel en cours de développement.
La fiabilité des réponses dépend du modèle utilisé.
L'affichage des formules mathématiques ne garantit pas
l'exactitude des calculs.

## À propos

Projet personnel développé par Iliana Kouadria,
étudiante en école d'ingénieurs informatique au CESI de Lyon,
intéressée par la Data Science et l'intelligence artificielle.

## Exemple d'utilisation 

<img width="1499" height="863" alt="Capture d’écran 2026-12-26 à 18 27 45" src="https://github.com/user-attachments/assets/2dd330dc-8b6a-4455-a1ef-5f26b840ee9c" />

<img width="1499" height="863" alt="Capture d’écran 2026-12-26 à 18 28 29" src="https://github.com/user-attachments/assets/9c02e09c-4a5f-4d3e-ae3c-011fae76f39c" />

<img width="1499" height="863" alt="Capture d’écran 2026-12-26 à 18 28 13" src="https://github.com/user-attachments/assets/709f0e64-dfbb-4eee-af4e-bd15c135c79e" />


