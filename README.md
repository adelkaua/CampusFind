# # CampusFind
Lost-and-found board for students.

Team 10 Ualiyeva Adel,Serikova Lyziza

## Features
Item and claim CRUD, text search, status filter, sorting by date or title, pagination, server validation, 404 and error pages.

## Technologies
Node.js 18+, Express 5, EJS, MongoDB, Mongoose, Bootstrap, dotenv.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and set `MONGODB_URI`, `PORT`
3. `node seed.js` (erases existing CampusFind data)
4. `npm start`, then open http://localhost:3000

No login is required.

## Work split 
- [Adel Ualiyeva]: Item model, controller, routes, views
- [Serikova Lyziza]: Claim model, controller, routes, views

## Diagram and screenshots
docs/diagram.drawio. 

## AI declaration
Tools: Claude,ChatGPT. AI tools were used as a supporting resource to assist with debugging, identifying and fixing technical errors, explaining code, improving application functionality, and organizing the shared project files into one ZIP archive. AI also provided technical guidance during the development and testing process.
Written mainly by hand: We created the interface, connected MongoDB, implemented CRUD operations, search, filtering, sorting, and a claims system. We also tested the website, fixed errors, and prepared the project documentation and ZIP archive. AI helped us combine files, debug code, improve buttons and forms, and organize the project.


