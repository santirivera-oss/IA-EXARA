async function enviarPrompt() {
    const input = document.getElementById('prompt');
    const prompt = input.value.trim();
    if (!prompt) return;

    const chatBox = document.getElementById('chat-box');
    chatBox.innerHTML += `<div class="user">🧑‍💻 ${prompt}</div>`;
    input.value = '';

    chatBox.innerHTML += `<div class="ai">⏳ Pensando...</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const res = await fetch('https://TU_BACKEND_URL/api/generate', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ prompt })
        });

        const data = await res.json();
        document.querySelector(".ai:last-child").innerText = "🤖 " + data.response;
    } catch (error) {
        document.querySelector(".ai:last-child").innerText = "⚠️ Error al conectar con Gemma.";
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}
