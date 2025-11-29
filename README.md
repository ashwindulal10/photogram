PhotoGram - Simple Full Project (static frontend + Express backend)
-----------------------------------------------------------------

Structure:
- backend/    (Express, Mongoose, Multer)
  - index.js
  - models/
  - routes/
  - uploads/  <-- where uploaded files land (create if not present)
- frontend/static/
  - consumer.html  (view feed + comment + rating)
  - creator.html   (upload media)
  - assets/placeholder.png

How to run locally:
1) Install MongoDB or use Atlas and set MONGO_URI environment variable.
2) Backend:
   cd backend
   npm install
   node index.js
   (server runs on port 4000)

3) Frontend:
   Open frontend/static/consumer.html and creator.html in a browser (or serve them with a simple static server).
   The frontend talks to http://localhost:4000 by default.

API endpoints:
- POST /api/media/upload   (file form-data: file,title,caption)
- GET  /api/media          (list media)
- POST /api/comments       (json: { mediaId, text })
- GET  /api/comments/:mediaId
- POST /api/ratings        (json: { mediaId, stars })
- GET  /api/ratings/avg/:mediaId

Notes:
- This project is intentionally simple (static frontend) so you can run it without a build step.
- If you want a React + Vite frontend instead I can generate that too, but it requires npm install/build on the frontend.
