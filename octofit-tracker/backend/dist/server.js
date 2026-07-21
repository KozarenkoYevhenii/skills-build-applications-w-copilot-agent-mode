"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
require("./config/database");
const User_1 = __importDefault(require("./models/User"));
const Team_1 = __importDefault(require("./models/Team"));
const Activity_1 = __importDefault(require("./models/Activity"));
const Leaderboard_1 = __importDefault(require("./models/Leaderboard"));
const Workout_1 = __importDefault(require("./models/Workout"));
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : `http://localhost:${port}`;
app.use(express_1.default.json());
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
    User_1.default.find().sort({ joinedAt: -1 }).lean()
        .then((users) => {
        res.json({ endpoint: '/api/users/', count: users.length, data: users });
    })
        .catch((error) => {
        res.status(500).json({ message: 'Failed to fetch users', error });
    });
});
app.get(['/api/teams', '/api/teams/'], (_req, res) => {
    Team_1.default.find()
        .populate('captain', 'name email level')
        .sort({ createdAt: -1 })
        .lean()
        .then((teams) => {
        res.json({ endpoint: '/api/teams/', count: teams.length, data: teams });
    })
        .catch((error) => {
        res.status(500).json({ message: 'Failed to fetch teams', error });
    });
});
app.get(['/api/activities', '/api/activities/'], (_req, res) => {
    Activity_1.default.find()
        .populate('user', 'name email level')
        .sort({ activityDate: -1 })
        .lean()
        .then((activities) => {
        res.json({ endpoint: '/api/activities/', count: activities.length, data: activities });
    })
        .catch((error) => {
        res.status(500).json({ message: 'Failed to fetch activities', error });
    });
});
app.get(['/api/leaderboard', '/api/leaderboard/'], (_req, res) => {
    Leaderboard_1.default.find()
        .populate('entries.user', 'name email level')
        .sort({ generatedAt: -1 })
        .lean()
        .then((leaderboard) => {
        res.json({ endpoint: '/api/leaderboard/', count: leaderboard.length, data: leaderboard });
    })
        .catch((error) => {
        res.status(500).json({ message: 'Failed to fetch leaderboard', error });
    });
});
app.get(['/api/workouts', '/api/workouts/'], (_req, res) => {
    Workout_1.default.find()
        .populate('personalizedFor', 'name email level')
        .sort({ createdAt: -1 })
        .lean()
        .then((workouts) => {
        res.json({ endpoint: '/api/workouts/', count: workouts.length, data: workouts });
    })
        .catch((error) => {
        res.status(500).json({ message: 'Failed to fetch workouts', error });
    });
});
app.listen(port, () => {
    console.log(`OctoFit backend listening on port ${port}`);
    console.log(`API base URL: ${baseUrl}`);
});
