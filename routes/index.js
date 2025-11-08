const express = require('express'); // Load Express
const router = express.Router();    // Create a router object

// Home page route
router.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

// About page route
router.get('/about', (req, res) => {
  res.render('about', { title: 'About Me' });
});

// Projects page route
router.get('/projects', (req, res) => {
  res.render('projects', { title: 'Projects' });
});

// Contact page GET route
router.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact' });
});

// Contact page POST route for handling form submissions
router.post('/contact', (req, res) => {
  // Extract form data from the request body
  const { name, email, message } = req.body;

  // Simple validation: check if name and email exist
  if (!name || !email) {
    return res.status(400).send('Name and Email are required fields.');
  }

  // Placeholder: Log the contact message to the console
  console.log("Contact form submission received:");
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Message:", message);

  // Respond with the contact page showing a success message
  res.render('contact', { title: 'Contact', success: true });
});

module.exports = router;
