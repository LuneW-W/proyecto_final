
document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById("chatForm");
    const userInput = document.getElementById("userInput");
    const messagesDiv = document.getElementById("messages");
    const uploadForm = document.getElementById("uploadForm");
    const uploadStatus = document.getElementById("uploadStatus");

    // --- Función para añadir mensajes con el estilo de burbuja moderno ---
    /**
     * Agrega un nuevo mensaje al contenedor de chat usando las clases CSS.
     * @param {string} text - El contenido del mensaje.
     * @param {string} sender - El remitente ('user' o 'bot').
     */
    function addMessage(text, sender) {
        // 1. Contenedor principal para la alineación (clases: .msg, .user/.bot)
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${sender}`; 
        
        // 2. La burbuja de mensaje con el contenido (clase: .message-bubble)
        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble';
        bubbleDiv.textContent = text;

        msgDiv.appendChild(bubbleDiv);
        messagesDiv.appendChild(msgDiv);
        
        // Asegurar que se haga scroll al último mensaje
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    
    // --- Lógica del Chat ---
    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        if (!text) return;

        // 1. Mostrar el mensaje del usuario con la estructura
        addMessage(text, 'user'); 
        userInput.value = ""; // Limpiar la entrada

        try {
            // Realizar la petición al servidor
            const response = await fetch("/chat", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: `message=${encodeURIComponent(text)}`
            });

            const data = await response.json();
            
            // 2. Mostrar la respuesta del bot 
            addMessage(data.response, 'bot');
            
        } catch (error) {
            console.error('Error al obtener la respuesta del chat:', error);
            addMessage("❌ Error: No se pudo conectar con el servidor.", 'bot');
        }
    });


    // --- Lógica de la Carga de Archivos ---
    uploadForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const file = document.getElementById("fileInput").files[0];
        if (!file) {
            uploadStatus.innerHTML = "❌ Selecciona un archivo.";
            return;
        }

        uploadStatus.innerHTML = "⏳ Subiendo archivo..."; // Feedback inmediato

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("/upload", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            // Mostrar el estado de la carga
            uploadStatus.innerHTML = "📌 " + data.message;
            
        } catch (error) {
            console.error('Error al subir el archivo:', error);
            uploadStatus.innerHTML = "❌ Error en la conexión al subir el archivo.";
        }
    });
    
    // Mensaje de Bienvenida (Opcional)
    addMessage("¡Hola! Soy tu Chatbot. Puedes cargar un documento para comenzar.", 'bot');
});