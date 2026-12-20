# NOVA-AI-CHATBOT


# ✨ NOVA AI – Intelligent AI Chatbot

<p align="center">
  <strong>Think Beyond. Discover More.</strong>
  <br/>
  An intelligent AI-powered chatbot built with HTML, CSS, JavaScript, n8n and Google Gemini AI.
</p>

---

## 🚀 About the Project

**NOVA AI** is a modern, web-based AI chatbot designed to provide an interactive and user-friendly conversational experience.

It allows users to ask questions, explore ideas, solve problems, generate creative content, and interact with an intelligent AI assistant.

The application uses **n8n for workflow automation** and **Google Gemini AI** to generate intelligent responses. The frontend is designed with a modern dark-themed interface and responsive layout.

---

## ✨ Features

- 🤖 **AI-Powered Conversations** – Interact with an AI assistant powered by Google Gemini.
- 💬 **Interactive Chat Interface** – Ask questions and receive AI-generated responses.
- 🆕 **New Chat** – Start a fresh conversation.
- 💡 **Suggested Prompts** – Quickly explore common tasks using predefined prompts.
- 🔍 **Explore AI** – Discover the assistant's capabilities.
- 🎨 **Modern UI Design** – Clean, attractive dark-themed interface.
- 📱 **Responsive Design** – Supports desktop, tablet and mobile screens.
- ⚡ **Workflow Automation** – Connects the frontend to an n8n AI workflow through a webhook.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and responsive design |
| JavaScript (ES6) | Frontend functionality |
| n8n | Workflow automation |
| Google Gemini AI | AI response generation |
| n8n Chat | Chat interface integration |
| Google Fonts | Typography |

---

## 🖥️ Project Preview

### Main Interface

![NOVA AI Main Interface](Chatbot1.png)

### Chatbot Interface

![NOVA AI Chat Interface](chatbot2.png)

---

## 📂 Project Structure

```text
NOVA-AI-CHATBOT/
│
├── index.html       # Main HTML structure
├── style.css        # Styling and responsive design
├── script.js        # Chatbot integration and interactions
│
├── Chatbot1.png     # Main interface screenshot
├── chatbot2.png     # Chat interface screenshot
│
└── README.md        # Project documentation
```

---

## ⚙️ How It Works

NOVA AI uses an n8n workflow to connect the frontend with Google Gemini AI.

### Workflow

1. The user enters a message in the chatbot.
2. The frontend sends the message to the n8n webhook.
3. n8n processes the incoming request.
4. The workflow sends the prompt to Google Gemini AI.
5. Gemini generates an appropriate response.
6. The response is returned through the workflow.
7. NOVA AI displays the response in the chat interface.

### Architecture

```text
       USER
         |
         v
   NOVA AI FRONTEND
    (HTML, CSS, JS)
         |
         v
     N8N WEBHOOK
         |
         v
    N8N WORKFLOW
         |
         v
   GOOGLE GEMINI AI
         |
         v
   GENERATED RESPONSE
         |
         v
    NOVA AI CHAT UI
```

---

## 💻 Installation and Setup

Follow these steps to run NOVA AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/AutiSiddhi03/NOVA-AI-CHATBOT.git
```

### 2. Navigate to the Project Folder

```bash
cd NOVA-AI-CHATBOT
```

### 3. Open the Project

Open the project folder in Visual Studio Code.

### 4. Configure the n8n Webhook

- Create an n8n workflow.
- Configure a Chat Trigger or compatible webhook endpoint.
- Connect the workflow to Google Gemini AI.
- Configure the response returned to the chat integration.
- Activate the workflow.
- Add your webhook URL to `script.js`.

### 5. Run the Application

Use the Live Server extension in VS Code.

Open `index.html` using Live Server.

Your NOVA AI chatbot is ready to use!

---

## 🔗 Project Repository

**GitHub:**  
https://github.com/AutiSiddhi03/NOVA-AI-CHATBOT

---

## 🔮 Future Improvements

- User authentication and profile management.
- Conversation history and chat storage.
- Multiple AI model integration.
- Voice input and voice responses.
- File upload and document-based question answering.
- Improved error handling and loading indicators.
- Chat export functionality.
- Enhanced security and webhook protection.

---

## 👩‍💻 Developer

**Siddhi K. Auti**

Computer Engineering Graduate | AI & Technology Enthusiast

- GitHub: [@AutiSiddhi03](https://github.com/AutiSiddhi03)

---

## ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub!

**NOVA AI – Think Beyond. Discover More.**
