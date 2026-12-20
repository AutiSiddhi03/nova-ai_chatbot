
import { createChat } from
'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';

// CONNECT TO YOUR N8N AI AGENT
const chat = createChat({
    webhookUrl:
    'https://siddhi03.app.n8n.cloud/webhook/29dc26cd-f5a4-4d6f-a22a-6778c814b2d2/chat',

    target: '#n8n-chat',
    mode: 'fullscreen',

    defaultLanguage: 'en',
    loadPreviousSession: false,

    initialMessages: [
        'Hey there! 👋',
        'I am NOVA, your intelligent AI assistant.',
        'What would you like to explore today?'
    ],

    i18n: {
        en: {
            title: 'NOVA AI',
            subtitle: 'Your intelligent assistant',
            footer: 'Powered by Google Gemini',
            getStarted: 'Start conversation',
            inputPlaceholder: 'Ask NOVA anything...'
        }
    }
});


// 1. NEW CHAT BUTTON
const newChatBtn = document.getElementById('newChatBtn');

newChatBtn.addEventListener('click', () => {
    
const newChatBtn = document.getElementById('newChatBtn');

newChatBtn.addEventListener('click', () => {
    window.location.reload();
});

    document.getElementById('n8n-chat')
        .scrollIntoView({ behavior: 'smooth' });
});


// 2. CHAT ASSISTANT BUTTON
document.getElementById('chatNav')
    .addEventListener('click', () => {

        document.getElementById('n8n-chat')
            .scrollIntoView({ behavior: 'smooth' });
    });


// 3. EXPLORE AI BUTTON
document.getElementById('exploreNav')
    .addEventListener('click', () => {

        chat.send(
            'Introduce yourself and explain the different types of questions and tasks you can help me with.'
        );

        document.getElementById('n8n-chat')
            .scrollIntoView({ behavior: 'smooth' });
    });


// 4. SUGGESTED QUESTION BUTTONS
document.querySelectorAll('.suggestion')
    .forEach((button) => {

        button.addEventListener('click', () => {

            const prompt = button.dataset.prompt;

            chat.send(prompt);

            document.getElementById('n8n-chat')
                .scrollIntoView({ behavior: 'smooth' });
        });
    });
