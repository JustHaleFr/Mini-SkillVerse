# Mini Skill-Verse

Mini Skill-Verse is a small e-learning website we made for the WEBD223 course. You can look at a list of courses, search for one, open it to watch the video, add a new course, and delete a course.

It's built with the MERN stack: MongoDB, Express, React and Node.js.

## What it can do
- Home page with a short welcome and a button that goes to the courses
- Courses page with all the courses shown as cards, plus a search bar to filter by title (extra feature)
- Course details page with the video, instructor, description and price
- Add Course page with a form
- Delete button on the details page
- If a course has no price (or the price is 0) it shows "Free"

So it covers Create, Read and Delete from CRUD. We didn't add Update/Edit.

## Design
We used one color scheme (indigo and white) on every page so the site looks matching and simple.
The home page, the course cards and the details page use images, and the details page shows a YouTube video.
There is a navbar on every page, a "Browse Courses" button on the home page, and a "View" button on each course card, so it's easy to move between pages.

## What we used
- React (made with Vite) for the website
- React Router to move between pages
- Node.js and Express for the server
- MongoDB with Mongoose for the database
- cors, so the React site is allowed to talk to the server

## Folders
```
mini-skill-verse/
  README.md
  client/
    index.html
    package.json
    vite.config.js
    src/
      main.jsx
      App.jsx
      App.css
      api.js
      components/
        Navbar.jsx
        Footer.jsx
      pages/
        Home.jsx
        Courses.jsx
        CourseDetails.jsx
        AddCourse.jsx
  server/
    package.json
    server.js
    seed.js
    models/
      Course.js
    routes/
      courseRoutes.js
```

The client folder is the React website and the server folder is the Express server.

## How it works
There are two programs running at the same time. The React website runs on port 5173 and the Express server runs on port 4000. When a page needs data, React sends a request to the server with fetch. The server asks MongoDB, then sends the answer back as JSON and React shows it on the page.

For example, when you open the Courses page, React asks the server for `GET /api/courses`, gets the list of courses, and makes a card for each one.

## Pages
- `/` Home
- `/courses` all the courses and the search bar
- `/courses/:id` details of one course (the id is the course's id from MongoDB)
- `/add` the form to add a course

We tried to give each page a different layout: Home has the text and image side by side, Courses is a 3 column grid, Details has the video on the left and info on the right, and Add Course is a form in the middle.

## API
All the routes start with `http://localhost:4000/api/courses`

- GET `/api/courses` gets all the courses
- GET `/api/courses/:id` gets one course
- POST `/api/courses` adds a course
- DELETE `/api/courses/:id` deletes a course

## Database
The database is called `miniSkillVerse` and the collection is `courses`. A course has:
- title (text, required)
- instructor (text)
- description (text)
- price (number)
- image (a link to an image)
- video (a YouTube link)

MongoDB also gives every course its own `_id`, which the website uses to open or delete the right one.

## How to run it
You need Node.js and MongoDB. MongoDB can be installed on your computer, or you can use a free MongoDB Atlas cluster instead.

**Database**

If you use local MongoDB, just make sure it's running. The code already points to it.

If you use Atlas, make a cluster, make a database user, allow your IP in Network Access, then copy the connection string. Put your password in it and add `/miniSkillVerse` before the `?`. Then paste it into `mongoose.connect(...)` in both `server/server.js` and `server/seed.js`. Don't upload your real password to GitHub.

**Server**

Open a terminal in VS Code and type:
```
cd server
npm install
npm run seed
npm start
```
`npm run seed` puts 3 sample courses in the database (running it again resets them). After `npm start` you should see "MongoDB connected" and "Server running on http://localhost:4000".

**Client**

Open a second terminal and type:
```
cd client
npm install
npm run dev
```
Then open http://localhost:5173 in the browser.

If the courses don't show up, try http://localhost:4000/api/courses. If you see text with the courses in it, the server is fine.

## Problems we ran into
- "ECONNREFUSED 127.0.0.1:27017" means the code is still trying to use the local MongoDB and it isn't running. Either start MongoDB or change the connection string to Atlas.
- "bad auth" means the username or password in the Atlas string is wrong.
- The courses page is empty if we forgot to run `npm run seed`.
- After changing anything in the server folder we have to stop it (Ctrl+C) and run `npm start` again. The client updates by itself.
- The video only plays with normal YouTube links like `youtube.com/watch?v=...`, and the video has to allow embedding.

## Things that could be better
- No edit feature yet
- No login, so anyone can add or delete courses
- Delete doesn't ask "are you sure?"
- Could add categories, ratings, or a favorites list

## Author
Name: 
Course: WEBD223
