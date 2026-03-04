# Admission Inquiry Chatbot System
## Vignan's Institute of Management and Technology for Women

## Overview
An interactive AI chatbot system designed specifically for **VIGNAN'S INSTITUTE OF MANAGEMENT AND TECHNOLOGY FOR WOMEN** to handle admission queries 24/7. The chatbot provides instant, accurate responses about courses, eligibility, fees, EAMCET/ECET counselling, and admission procedures.

### 🎓 Institution Details
- **Name:** Vignan's Institute of Management and Technology for Women
- **Status:** Autonomous Institution
- **Approvals:** AICTE Approved, Affiliated to JNTUH
- **Accreditations:** NAAC, NBA, NIRF Recognized
- **Counselling Codes:** 
  - EAMCET/ECET: **VMTW**
  - PGECET: **VMTW1**
- **Admission Contact:** 9652910002, 9652910003, 9652910004

## Features
- 🤖 Automated response to admission queries for Vignan's Institute
- ⏰ Available 24/7 without office hour limitations
- 📚 Comprehensive information on B.Tech, MBA, M.Tech programs
- 💬 User-friendly chat interface with institutional branding
- 🎯 Pattern-based intelligent response matching
- 📝 Vignan's specific counselling codes (VMTW/VMTW1)
- 📞 Direct admission helpline integration (9652910002/3/4)
- 🏫 NAAC, NBA, NIRF accreditation information
- 🎓 EAMCET, ECET, PGECET counselling guidance
- 🏠 Hostel, infrastructure, and placement details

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
- Course information (B.Tech, MBA, M.Tech programs)
- Eligibility criteria for different programs
- Fee structure and scholarship details
- EAMCET/ECET/PGECET counselling codes (VMTW/VMTW1)
- Admission procedures and document requirements
- Application deadlines and important dates
- Hostel facilities and infrastructure
- NAAC, NBA, NIRF accreditation details
- Placement and training information
- Contact information and campus location
- Virtual tour and college video access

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
