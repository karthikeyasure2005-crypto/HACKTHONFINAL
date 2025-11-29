const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Participant = require('./models/Participant');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Seed data function
const seedParticipants = async () => {
  try {
    const count = await Participant.countDocuments();
    if (count === 0) {
      const sampleParticipants = [
        { name: 'John Doe', email: 'john.doe@example.com', voterId: 'VOT001', district: 'North District', hasVoted: true },
        { name: 'Jane Smith', email: 'jane.smith@example.com', voterId: 'VOT002', district: 'South District', hasVoted: false },
        { name: 'Bob Johnson', email: 'bob.johnson@example.com', voterId: 'VOT003', district: 'East District', hasVoted: true },
        { name: 'Alice Brown', email: 'alice.brown@example.com', voterId: 'VOT004', district: 'West District', hasVoted: false },
        { name: 'Charlie Wilson', email: 'charlie.wilson@example.com', voterId: 'VOT005', district: 'Central District', hasVoted: true },
        { name: 'Diana Davis', email: 'diana.davis@example.com', voterId: 'VOT006', district: 'North District', hasVoted: false },
        { name: 'Edward Miller', email: 'edward.miller@example.com', voterId: 'VOT007', district: 'South District', hasVoted: true },
        { name: 'Fiona Garcia', email: 'fiona.garcia@example.com', voterId: 'VOT008', district: 'East District', hasVoted: false },
        { name: 'George Martinez', email: 'george.martinez@example.com', voterId: 'VOT009', district: 'West District', hasVoted: true },
        { name: 'Helen Rodriguez', email: 'helen.rodriguez@example.com', voterId: 'VOT010', district: 'Central District', hasVoted: false }
      ];
      await Participant.insertMany(sampleParticipants);
      console.log('Sample participants seeded');
    }
  } catch (error) {
    console.error('Error seeding participants:', error);
  }
};

// MongoDB Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    await seedParticipants();
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Backend server is running and connected to MongoDB Atlas!' });
});

// Participants routes
app.get('/api/participants', async (req, res) => {
  try {
    const participants = await Participant.find().sort({ registrationDate: -1 });
    res.json(participants);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching participants', error: error.message });
  }
});

app.get('/api/participants/stats', async (req, res) => {
  try {
    const total = await Participant.countDocuments();
    const voted = await Participant.countDocuments({ hasVoted: true });
    const notVoted = total - voted;
    res.json({ total, voted, notVoted });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching participant stats', error: error.message });
  }
});

// Connect to MongoDB and start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});