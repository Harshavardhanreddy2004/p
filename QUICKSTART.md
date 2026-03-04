# Quick Start Guide - Admission Inquiry Chatbot

## 🚀 Getting Started in 3 Easy Steps

### Step 1: Install Dependencies
Open your terminal/command prompt in the project folder and run:
```bash
pip install -r requirements.txt
```

This will install:
- Flask (Web framework)
- Flask-CORS (Cross-Origin Resource Sharing)

### Step 2: Start the Server
Run the application:
```bash
python app.py
```

You should see:
```
==================================================
🤖 Admission Inquiry Chatbot Server
==================================================
Server starting on http://localhost:5000
Press Ctrl+C to stop the server
==================================================
```

### Step 3: Open the Chatbot
Open your web browser and go to:
```
http://localhost:5000
```

That's it! Your chatbot is now running! 🎉

---

## 📋 What the Chatbot Can Do

### Supported Queries:
1. **Courses** - "What courses do you offer?"
2. **Eligibility** - "What are the eligibility criteria?"
3. **Fees** - "What is the fee structure?"
4. **Admission Process** - "How do I apply?"
5. **Documents** - "What documents are required?"
6. **Deadlines** - "When is the application deadline?"
7. **Scholarships** - "Do you offer scholarships?"
8. **Hostel** - "Tell me about hostel facilities"
9. **Contact** - "How can I contact you?"

### Try These Sample Questions:
- "Hello"
- "What programs do you offer?"
- "Am I eligible for admission?"
- "How much are the fees?"
- "What is the admission procedure?"
- "What documents do I need?"
- "Contact information"

---

## 🛠️ Customization Tips

### 1. Update Institution Information
Edit `knowledge_base.json` to customize:
- Course names
- Fee amounts
- Contact details
- Eligibility criteria
- Admission dates

### 2. Add New Topics
In `knowledge_base.json`, add new sections like:
```json
"new_topic": {
    "patterns": ["keyword1", "keyword2", "phrase"],
    "responses": [
        "Your detailed response here"
    ]
}
```

### 3. Change Colors/Styling
Edit `static/style.css` to modify:
- Color scheme (search for color codes like #667eea)
- Fonts
- Layout spacing
- Button styles

### 4. Modify Chatbot Behavior
Edit `app.py` to change:
- Response matching logic
- Add logging
- Integrate with databases
- Add authentication

---

## 🐛 Troubleshooting

### Problem: "Module not found" error
**Solution**: Install dependencies
```bash
pip install -r requirements.txt
```

### Problem: Port 5000 already in use
**Solution**: Change port in `app.py` (line 68):
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Changed to 5001
```

### Problem: Changes not reflecting
**Solution**: Hard refresh browser (Ctrl + F5) or restart server

### Problem: Chatbot not responding
**Solution**: Check browser console (F12) for errors and ensure server is running

---

## 📁 Project Structure Explained

```
Project/
│
├── app.py                      # Main Flask application
│   ├── Load knowledge base
│   ├── Pattern matching logic
│   └── API endpoints
│
├── knowledge_base.json         # All Q&A data
│   └── Categories with patterns and responses
│
├── requirements.txt            # Python dependencies
│
├── templates/
│   └── index.html             # Chat interface HTML
│
├── static/
│   ├── style.css              # All styling and animations
│   └── script.js              # Chat functionality and API calls
│
└── README.md                  # Full documentation
```

---

## 🔄 Development Workflow

### Making Changes:
1. **Content Changes**: Edit `knowledge_base.json` → Restart server
2. **UI Changes**: Edit `style.css` or `index.html` → Refresh browser
3. **Logic Changes**: Edit `app.py` → Restart server
4. **Frontend Logic**: Edit `script.js` → Hard refresh browser

### Testing:
1. Start the server
2. Open browser to localhost:5000
3. Test various queries
4. Check browser console for errors (F12)
5. Check terminal for server logs

---

## 🎯 Next Steps

### Enhancements You Can Add:
1. **Database Integration**: Store conversations in SQLite/MySQL
2. **User Authentication**: Track individual students
3. **Admin Panel**: Update responses without editing JSON
4. **Analytics**: Track popular questions
5. **Email Integration**: Send inquiry summaries via email
6. **Multi-language Support**: Add translations
7. **Voice Input**: Add speech recognition
8. **File Upload**: Allow document uploads
9. **Real-time Status**: Show current application status
10. **Integration**: Connect with existing admission system

### Learning Resources:
- Flask Documentation: https://flask.palletsprojects.com/
- JavaScript MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- CSS Tricks: https://css-tricks.com/

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review the README.md
3. Check error messages in terminal
4. Verify all files are in correct locations

---

## ✅ Checklist Before Deployment

- [ ] Test all question categories
- [ ] Update contact information
- [ ] Verify all links work
- [ ] Check responsive design on mobile
- [ ] Update institution-specific details
- [ ] Test error handling
- [ ] Review security settings
- [ ] Add proper logging
- [ ] Set debug=False for production
- [ ] Configure proper hosting

---

**Happy Coding! 🚀**

For questions or feedback, refer to the main README.md file.
