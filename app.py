from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import json
import re
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Load knowledge base
def load_knowledge_base():
    """Load the knowledge base from JSON file"""
    try:
        with open('knowledge_base.json', 'r', encoding='utf-8') as file:
            return json.load(file)
    except FileNotFoundError:
        print("Error: knowledge_base.json not found")
        return {}

knowledge_base = load_knowledge_base()

def find_best_match(user_message):
    """
    Find the best matching response based on user input
    Uses pattern matching to identify intent
    """
    user_message = user_message.lower().strip()
    
    # Check each category in knowledge base
    for category, data in knowledge_base.items():
        patterns = data.get('patterns', [])
        
        # Check if any pattern matches the user message
        for pattern in patterns:
            if pattern.lower() in user_message:
                responses = data.get('responses', [])
                if responses:
                    return responses[0]
    
    # Return default response if no match found
    default_responses = knowledge_base.get('default', {}).get('responses', [])
    return default_responses[0] if default_responses else "I'm sorry, I couldn't understand that. Could you please rephrase your question?"

def get_chatbot_response(user_message):
    """
    Process user message and return appropriate response
    """
    if not user_message or user_message.strip() == "":
        return "Please ask a question about admissions."
    
    response = find_best_match(user_message)
    return response

@app.route('/')
def index():
    """Render the main chat interface"""
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    """
    Handle chat requests from the frontend
    Expects JSON with 'message' field
    Returns JSON with 'response' field
    """
    try:
        data = request.get_json()
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({
                'response': 'Please enter a message.',
                'timestamp': datetime.now().strftime('%H:%M')
            })
        
        # Get chatbot response
        bot_response = get_chatbot_response(user_message)
        
        return jsonify({
            'response': bot_response,
            'timestamp': datetime.now().strftime('%H:%M')
        })
    
    except Exception as e:
        print(f"Error processing request: {str(e)}")
        return jsonify({
            'response': 'Sorry, I encountered an error. Please try again.',
            'timestamp': datetime.now().strftime('%H:%M')
        }), 500

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Chatbot is running'
    })

if __name__ == '__main__':
    print("=" * 50)
    print("🤖 Admission Inquiry Chatbot Server")
    print("=" * 50)
    print("Server starting on http://localhost:5000")
    print("Press Ctrl+C to stop the server")
    print("=" * 50)
    app.run(debug=True, host='0.0.0.0', port=5000)
