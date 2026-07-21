import express from 'express';
import './config/database';
import UserModel from './models/User';
import TeamModel from './models/Team';
import ActivityModel from './models/Activity';
import LeaderboardModel from './models/Leaderboard';
import WorkoutModel from './models/Workout';

const app = express();
const port = Number(process.env.PORT) || 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${port}`;

app.use(express.json());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'octofit-backend',
    apiBaseUrl: baseUrl,
  });
});

app.get('/api', (_req, res) => {
  res.json({
    apiBaseUrl: baseUrl,
    routes: [
      '/api/users/',
      '/api/teams/',
      '/api/activities/',
      '/api/leaderboard/',
      '/api/workouts/',
    ],
  });
});

app.get(['/api/users', '/api/users/'], (_req, res) => {
  UserModel.find().sort({ joinedAt: -1 }).lean()
    .then((users) => {
      res.json({ endpoint: '/api/users/', count: users.length, data: users });
    })
    .catch((error: unknown) => {
      res.status(500).json({ message: 'Failed to fetch users', error });
    });
});

app.get(['/api/teams', '/api/teams/'], (_req, res) => {
  TeamModel.find()
    .populate('captain', 'name email level')
    .sort({ createdAt: -1 })
    .lean()
    .then((teams) => {
      res.json({ endpoint: '/api/teams/', count: teams.length, data: teams });
    })
    .catch((error: unknown) => {
      res.status(500).json({ message: 'Failed to fetch teams', error });
    });
});

app.get(['/api/activities', '/api/activities/'], (_req, res) => {
  ActivityModel.find()
    .populate('user', 'name email level')
    .sort({ activityDate: -1 })
    .lean()
    .then((activities) => {
      res.json({ endpoint: '/api/activities/', count: activities.length, data: activities });
    })
    .catch((error: unknown) => {
      res.status(500).json({ message: 'Failed to fetch activities', error });
    });
});

app.get(['/api/leaderboard', '/api/leaderboard/'], (_req, res) => {
  LeaderboardModel.find()
    .populate('entries.user', 'name email level')
    .sort({ generatedAt: -1 })
    .lean()
    .then((leaderboard) => {
      res.json({ endpoint: '/api/leaderboard/', count: leaderboard.length, data: leaderboard });
    })
    .catch((error: unknown) => {
      res.status(500).json({ message: 'Failed to fetch leaderboard', error });
    });
});

app.get(['/api/workouts', '/api/workouts/'], (_req, res) => {
  WorkoutModel.find()
    .populate('personalizedFor', 'name email level')
    .sort({ createdAt: -1 })
    .lean()
    .then((workouts) => {
      res.json({ endpoint: '/api/workouts/', count: workouts.length, data: workouts });
    })
    .catch((error: unknown) => {
      res.status(500).json({ message: 'Failed to fetch workouts', error });
    });
});

app.listen(port, () => {
  console.log(`OctoFit backend listening on port ${port}`);
  console.log(`API base URL: ${baseUrl}`);
});
