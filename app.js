// Step 5: Express Server Setup (with beginner comments)

// 1. Import required modules for the app
const express = require('express');      // Express = main web framework
const path = require('path');            // Path = helps deal with file paths

// 2. Create Express 'app' object (your web server)
const app = express();
const PORT = 3000;                       // Use any free port you want

// 3. Set EJS as your page template engine
app.set('view engine', 'ejs');           // Tells Express to use EJS files for pages

// 4. Set the directory where your EJS templates are stored
app.set('views', path.join(__dirname, 'views')); // Points to the 'views' folder

// 5. Make files in 'public' folder (CSS/images/scripts) visible to the browser
app.use(express.static(path.join(__dirname, 'public')));

// 6. Use your routes from routes/index.js (you'll create this file soon)
const mainRoutes = require('./routes/index');
app.use('/', mainRoutes);                // Any page requests go through these routes

// 7. Start the server!
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`); // See this in Terminal
});
