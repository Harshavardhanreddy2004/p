# TEST GUIDE - Admission Inquiry Chatbot

## ✅ Quick Testing Steps

### 1. Start the Application
```bash
python app.py
```

### 2. Test URLs
- Main Interface: http://localhost:5000
- Health Check: http://localhost:5000/health

### 3. Test Queries

#### Basic Queries:
- "Hello"
- "Hi there"

#### Course Information:
- "What courses do you offer?"
- "Tell me about programs"
- "Available courses"

#### Eligibility:
- "What are the eligibility criteria?"
- "Am I eligible?"
- "Qualification required"

#### Fees:
- "What is the fee structure?"
- "How much does it cost?"
- "Tell me about fees"

#### Admission Process:
- "How do I apply?"
- "What is the admission procedure?"
- "Application process"

#### Documents:
- "What documents are required?"
- "Papers needed"
- "Documentation"

#### Deadlines:
- "When is the deadline?"
- "Important dates"
- "Last date to apply"

#### Scholarships:
- "Do you offer scholarships?"
- "Financial aid"
- "Merit scholarship"

#### Hostel:
- "Tell me about hostel facilities"
- "Accommodation"
- "Residence"

#### Contact:
- "How can I contact you?"
- "Phone number"
- "Address"

### 4. Expected Behavior
- ✅ Bot should respond within 1-2 seconds
- ✅ Typing indicator should appear briefly
- ✅ Messages should be well-formatted
- ✅ Time stamps should be displayed
- ✅ Interface should be responsive

### 5. Browser Compatibility
Test on:
- Chrome ✓
- Firefox ✓
- Edge ✓
- Safari ✓

### 6. Mobile Testing
- Open http://localhost:5000 on mobile browser
- Test responsiveness
- Check touch interactions

## 🔍 Debugging Tips

### If something doesn't work:
1. Check terminal for errors
2. Open browser console (F12)
3. Verify server is running
4. Check network tab in dev tools
5. Ensure all files are in correct locations

### Common Issues:
- **No response**: Check if server is running
- **404 error**: Verify URL is correct
- **500 error**: Check server logs
- **Styling broken**: Clear cache (Ctrl + F5)

## 📊 Success Criteria
- [x] Server starts without errors
- [x] UI loads properly
- [x] All queries get responses
- [x] Typing indicator works
- [x] Messages display correctly
- [x] Quick suggestions work
- [x] Mobile responsive
- [x] No console errors

---

**Ready for Production! 🚀**
