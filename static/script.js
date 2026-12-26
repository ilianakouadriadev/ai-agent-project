/* RÉCUPÉRATION DES ÉLÉMENTS HTML */

const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");
const chatMessages = document.getElementById("chat-messages");


/* CONVERSION DU MARKDOWN */

function formatMarkdown(message, element) {

    // Vérification des bibliothèques

    if (typeof marked === "undefined" ||
        typeof DOMPurify === "undefined") {

        element.textContent = message;
        return;
    }

    // Protection temporaire des formules mathématiques

    const formulas = [];
    const prefix = "PINKYMATH" + Math.random().toString(36).slice(2) + "X";

    const protectedMessage = message.replace(
        /\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g,

        function (formula) {

            const index = formulas.length;

            formulas.push(formula);

            return prefix + index + "END";
        }
    );

    // Conversion du Markdown en HTML

    const html = marked.parse(protectedMessage, {
        async: false,
        breaks: true
    });

    // Sécurisation du HTML généré

    element.innerHTML = DOMPurify.sanitize(html, {
        ALLOWED_TAGS: [
            "h1", "h2", "h3", "h4", "h5", "h6",
            "p", "strong", "em", "ul", "ol",
            "li", "pre", "code", "blockquote",
            "br", "hr", "table", "thead",
            "tbody", "tr", "th", "td"
        ],
        ALLOWED_ATTR: []
    });

    element.classList.add("markdown-content");

    // Restauration des formules mathématiques

    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT
    );

    const pattern = new RegExp(prefix + "(\\d+)END", "g");

    let node;

    while ((node = walker.nextNode())) {

        node.nodeValue = node.nodeValue.replace(
            pattern,
            function (match, index) {
                return formulas[Number(index)] ?? match;
            }
        );
    }
}


/* AFFICHAGE DES MESSAGES */

function addMessage(message, role) {

    const messageElement = document.createElement("div");

    messageElement.classList.add(role + "-message");

    // Markdown uniquement pour les réponses de l'assistant

    if (role === "assistant") {

        formatMarkdown(message, messageElement);

    } else {

        messageElement.textContent = message;

    }

    chatMessages.appendChild(messageElement);

    // Affichage des formules mathématiques

    if (typeof renderMathInElement === "function") {

        renderMathInElement(messageElement, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "\\[", right: "\\]", display: true },
                { left: "\\(", right: "\\)", display: false },
                { left: "$", right: "$", display: false }
            ],
            throwOnError: false,
            trust: false
        });

    }

    // Défilement automatique

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* ENVOI DES MESSAGES */

sendButton.addEventListener("click", async function () {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user");

    userInput.value = "";
    sendButton.disabled = true;

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error("Erreur du serveur");
        }

        const data = await response.json();

        addMessage(data.response, "assistant");

    } catch (error) {

        addMessage("Une erreur est survenue.", "assistant");

        console.error(error);

    } finally {

        sendButton.disabled = false;
    }

});