import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import taskRoutes from './routes/tasks.js';
import requireKey from './requireKey.js';

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());

app.use(express.static('public'));

// Routes
app.use('/api/tasks', requireKey, taskRoutes);

// Connect to DB
mongoose.connect(process.env.MONGODB_URI!)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ DB Error:', err));

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Task API</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      margin: 0;
      padding: 0;
      color: #333;
      line-height: 1.6;
    }
    .container {
      max-width: 800px;
      margin: 40px auto;
      padding: 30px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.1);
    }
    h1 {
      color: #2c3e50;
      text-align: center;
      margin-bottom: 10px;
    }
    .tagline {
      text-align: center;
      color: #7f8c8d;
      font-size: 1.1em;
      margin-bottom: 30px;
    }
    .status {
      text-align: center;
      background: #d5f5e3;
      color: #27ae60;
      padding: 10px;
      border-radius: 6px;
      font-weight: bold;
      margin-bottom: 30px;
    }
    .routes {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #3498db;
    }
    .routes h2 {
      margin-top: 0;
      color: #2c3e50;
    }
    .routes ul {
      padding-left: 20px;
    }
    .routes li {
      margin: 10px 0;
      font-family: 'Courier New', monospace;
    }
    .routes strong {
      color: #2980b9;
    }
    .links {
      text-align: center;
      margin-top: 30px;
    }
    .btn {
      display: inline-block;
      padding: 12px 24px;
      background: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 6px;
      font-weight: bold;
      margin: 0 10px;
      box-shadow: 0 4px 6px rgba(52, 152, 219, 0.2);
      transition: all 0.3s ease;
    }
    .btn:hover {
      background: #2980b9;
      transform: translateY(-2px);
    }
    .footer {
      text-align: center;
      margin-top: 40px;
      color: #95a5a6;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>✅ Task API is Running!</h1>
    <p class="tagline">A modern REST API built with Express & TypeScript</p>
    
    <div class="status">
      🌐 Connected to MongoDB Atlas
    </div>

    <div class="routes">
      <h2>Available Routes</h2>
      <ul>
        <li><strong>GET /api/tasks</strong> - Get all tasks</li>
        <li><strong>POST /api/tasks</strong> - Create a new task</li>
        <li><strong>PUT /api/tasks/:id</strong> - Update a task</li>
        <li><strong>DELETE /api/tasks/:id</strong> - Delete a task</li>
      </ul>
    </div>

    <div class="links">
      <a href="/api/tasks" class="btn">View Tasks (JSON)</a>
      <a href="javascript:fetch('/api/tasks', { method: 'POST',headers: { 'Content-Type': 'application/json' },body: JSON.stringify({ title: 'Test from UI', userId: 'ui' })}).then(res => res.json()).then(console.log)"class="btn" style="background:#e67e22">Add Test Task</a>
    </div>
  </div>

  <div class="footer">
    Task API • Built with ❤️ using Express + TypeScript + MongoDB
  </div>
</body>
</html>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Task API running at http://localhost:${PORT}`);
});