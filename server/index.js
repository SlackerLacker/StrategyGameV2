const express = require('express');
const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
// Make sure the path to your service account key is correct
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
const port = 3001;

app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the server!' });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});