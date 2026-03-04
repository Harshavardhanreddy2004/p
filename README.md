# Admission Inquiry Chatbot System

## Overview
An interactive chatbot system designed to handle educational institution admission queries 24/7. The chatbot provides instant, accurate responses about courses, eligibility, fees, and admission procedures.

## Features
- 🤖 Automated response to common admission queries
- ⏰ Available 24/7 without office hour limitations
- 📚 Comprehensive information on courses, eligibility, fees, and procedures
- 💬 User-friendly chat interface
- 🎯 Pattern-based intelligent response matching
- 📝 Easy to customize knowledge base

## Technology Stack
- **Backend**: Python Flask
- **Frontend**: HTML, CSS, JavaScript
- **Data Storage**: JSON-based knowledge base

## Installation and Setup

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Steps to Run

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Application**
   ```bash
   python app.py
   ```

3. **Access the Chatbot**
   - Open your web browser
   - Navigate to: `http://localhost:5000`

## Project Structure
```
Project/
├── app.py                  # Flask backend server
├── knowledge_base.json     # FAQ and responses database
├── requirements.txt        # Python dependencies
├── static/
│   ├── style.css          # Styling for chat interface
│   └── script.js          # Chat functionality
├── templates/
│   └── index.html         # Main chat interface
└── README.md              # Documentation
```

## Customization

### Adding New Questions and Answers
Edit `knowledge_base.json` to add new topics, questions, and responses.

### Modifying the Interface
- Update `static/style.css` for styling changes
- Modify `templates/index.html` for layout changes
- Edit `static/script.js` for functionality changes

## Sample Queries the Chatbot Can Handle
- Course information
- Eligibility criteria
- Fee structure
- Admission procedures
- Application deadlines
- Contact information
- Document requirements

## Benefits
- ✅ Reduces staff workload
- ✅ Eliminates repetitive query handling
- ✅ Provides instant responses
- ✅ Reduces human errors
- ✅ Improves student satisfaction
- ✅ Available outside office hours

## Future Enhancements
- Integration with database for real-time information
- Multi-language support
- Voice input/output capabilities
- Integration with admission portal
- Analytics dashboard for query tracking
- AI/ML-based natural language understanding

## Support
For issues or questions, please contact your institution's IT department.
