# CodeAlpha Task Two | Event Registration System
**Author:** Harrison Daniel Chinomso

A beginner-friendly Event Registration System built with Node.js (Express).  
Users can view events, register for them, and see their registrations. Includes an admin route to view all registrations.

---

## Project Structure

```bash
event-registration/
|--- server.js                 # Main server file (starts Express app)
|--- /routes
|    └── eventRoutes.js       # API routes for events & registrations
|--- /models
|    └── eventModel.js        # In-memory "database" + logic
|--- /public
|    ├── index.html           # Frontend page
|    ├── style.css            # Styles for frontend
|    └── script.js            # Frontend JS (API calls + DOM updates)
|--- README.md                 # Project documentation
```

---

## Features

- View list of upcoming events
- Register for existing events or type your own
- Display user registrations
- Admin route to view all registrations
- Fully styled frontend with alerts for success messages
- In-memory storage (temporary, resets when server restarts)
- Optional: Database logic commented out for learning (MongoDB example included)

---

## Installation & Setup
**1. Clone the repository:**
```bash
git clone https://github.com/Daniel-code-OrbitForge/event-registration.git
cd event-registration
```

**2. Install Dependencies:**
```bash
npm init -y
npm install express body-parser
```

**3. Start the server:**
```bash
node server.js
```

---

## Usage
**Option 1 - Frontend (Browser):**
- Open http://localhost:3001
- View the list of events
- Register for an event using the form
- Success message shows as temporary alert
- Your registered events (Registrations) will show up under "My Registrations"

**Option 2 - Backend API Testing (Postman/ cURL):**
- **GET Events**
```bash
GET http://localhost:3001/api/events
```

- **GET Event details**
```bash
GET http://localhost:3001/api/events/1
```

- **POST Registration (RESTful)**
```bash
POST http://localhost:3001/api/events/1/register
Content-Type: application/json

{
  "userName": "John Doe",
  "email": "john@example.com"
}
```

- **GET Registrations for an Event**
```bash
GET http://localhost:3001/api/events/1/registrations
```

- **Admin Route | All Registrations**
```bash
GET http://localhost:3001/api/admin/registrations
```

---

## How it works
1. User visits the Frontend or uses API 
2. Backend stores Events and Registrations in-memory
3. Each registration links the user to a particular/ specific **Event**
4. Admin can view all **Registrations**
5. (Optional) Database logic included but commented out for future and learning purposes.

---

## Limitations
- In-memory storage → all data is lost when server restarts.
- No authentication for users/admins.
- No persistent database (MongoDB/PostgreSQL can be added later).

---

## Future Improvements
- Connect to a database for persistent storage.
- Add user authentication for secure registrations.
- Allow event organizers to create/manage events.
- Add analytics (number of registrations per event, etc.).
- Deploy to cloud (Heroku, Vercel, etc.).

---

## Tech Stack
- Node.js (runtime)
- Express.js (server)
- Vanilla HTML + CSS + JS (frontend)

---

## Learning Notes
- Express.js handles API routes **(/api/events, /api/events/:id/register)**.
- Models **(eventModel.js)** separate core logic from routes.
- Frontend **(index.html + script.js)** fetches data from API and updates the DOM dynamically.
- Admin Route demonstrates simple access to all registrations.
- Database logic is commented out to teach MongoDB integration with Mongoose.

---

## Summary
- **This project demonstrates:**
- Building a RESTful API with Node.js + Express
- Linking users and events in memory
- Dynamic frontend updates using vanilla JS
- Admin route for viewing all data
- Preparing for database integration in the future

---

## Thanks
Thanks for checking out this project!
Built as a learning project **(internship @CodeAlpha 2025).** Feel free to use, improve, and share feedback.

---

## Contact Infomation
I’d love to connect! Whether it’s for **collaboration, research,internship opportunities, freelancing, or remote work opportunities**, feel free to reach out through any of the following channels:

- **Email**: [harrisonjrn@proton.me](mailto:harrisonjrn@proton.me)  
- **Phone**: [+233 (0) 559-080-863](tel:+233559080863)  
- **Location**: Accra, Ghana  

### Social Profiles
- [GitHub](https://github.com/Daniel-code-OrbitForge)  
- [LinkedIn](https://www.linkedin.com/in/harrison-daniel-36bb84378)  
- [Twitter / X](https://x.com/DanielH62532053)  
- [Facebook](https://www.facebook.com/Harrison.c.daniel)  

I’m always open to professional conversations, networking, and sharing ideas.  
Don’t hesitate to drop me a message, I look forward to hearing from you!

---