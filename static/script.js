// Global variables
let isTyping = false;
let isChatOpen = false;

// Toggle chat window
function toggleChat() {
    const chatContainer = document.getElementById('chatContainer');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const notificationBadge = document.getElementById('notificationBadge');
    
    isChatOpen = !isChatOpen;
    
    if (isChatOpen) {
        chatContainer.classList.add('active');
        chatContainer.classList.remove('minimized');
        chatbotToggle.classList.add('active');
        
        // Hide notification badge when opened
        if (notificationBadge) {
            notificationBadge.style.display = 'none';
        }
        
        // Focus on input when opened
        setTimeout(() => {
            document.getElementById('userInput').focus();
        }, 400);
    } else {
        chatContainer.classList.remove('active');
        chatContainer.classList.add('minimized');
        chatbotToggle.classList.remove('active');
    }
}

// Auto-resize textarea as user types
document.getElementById('userInput').addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

// Handle Enter key press
function handleKeyPress(event) {
    // If Enter is pressed without Shift, send message
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Send quick suggestion message
function sendQuickMessage(message) {
    document.getElementById('userInput').value = message;
    sendMessage();
}

// Get current time in HH:MM format
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
}

// Add message to chat (legacy function - calls new one)
function addMessage(text, isUser = false) {
    addMessageWithImage(text, '', isUser);
}

// Format message text (convert \n to <br>, preserve formatting, handle images)
function formatMessage(text) {
    // Split by double newlines for paragraphs
    const paragraphs = text.split('\n\n');
    
    let formatted = '';
    paragraphs.forEach(para => {
        if (para.trim()) {
            // Check if it's a list item
            if (para.trim().startsWith('-')) {
                const items = para.split('\n').filter(item => item.trim());
                formatted += '<ul>';
                items.forEach(item => {
                    const cleanItem = item.trim().replace(/^-\s*/, '');
                    formatted += `<li>${cleanItem}</li>`;
                });
                formatted += '</ul>';
            } else {
                // Regular paragraph
                const lines = para.split('\n').filter(line => line.trim());
                lines.forEach(line => {
                    formatted += `<p>${line}</p>`;
                });
            }
        }
    });
    
    return formatted;
}

// Add message with optional image support
function addMessageWithImage(text, imageUrl = '', isUser = false) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const avatar = isUser ? '👤' : '🤖';
    const time = getCurrentTime();
    
    // Format the message text (preserve line breaks and formatting)
    const formattedText = formatMessage(text);
    
    // Add image if URL provided
    const imageHtml = imageUrl ? `<img src="${imageUrl}" alt="College Image" class="message-image" />` : '';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <div class="message-text">
                ${imageHtml}
                ${formattedText}
            </div>
            <div class="message-time">${time}</div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typingIndicator';
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Send message to server
async function sendMessage() {
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');
    const message = userInput.value.trim();
    
    // Check if message is empty
    if (!message) {
        return;
    }
    
    // Prevent multiple sends
    if (isTyping) {
        return;
    }
    
    // Add user message to chat
    addMessage(message, true);
    
    // Clear input
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // Disable send button and show typing indicator
    isTyping = true;
    sendButton.disabled = true;
    showTypingIndicator();
    
    try {
        // Send request to server
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error('Server error');
        }
        
        const data = await response.json();
        
        // Simulate slight delay for more natural interaction
        setTimeout(() => {
            hideTypingIndicator();
            addMessage(data.response, false);
            isTyping = false;
            sendButton.disabled = false;
            userInput.focus();
        }, 500);
        
    } catch (error) {
        console.error('Error:', error);
        hideTypingIndicator();
        addMessage('Sorry, I encountered an error. Please try again later.', false);
        isTyping = false;
        sendButton.disabled = false;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Start with chat closed
    const chatContainer = document.getElementById('chatContainer');
    chatContainer.classList.add('minimized');
    
    // Show notification badge to indicate chatbot is available
    const notificationBadge = document.getElementById('notificationBadge');
    if (notificationBadge) {
        notificationBadge.style.display = 'flex';
    }
    
    // Add event listener to send button
    document.getElementById('sendButton').addEventListener('click', sendMessage);
    
    console.log('Chatbot initialized successfully!');
    console.log('Click the chatbot icon to start chatting!');
});

// Handle page visibility change (pause/resume animations when tab is inactive)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden
        console.log('Chat paused');
    } else {
        // Page is visible
        console.log('Chat resumed');
        document.getElementById('userInput').focus();
    }
});
