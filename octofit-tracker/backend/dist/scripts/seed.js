"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const User_1 = __importDefault(require("../models/User"));
const Team_1 = __importDefault(require("../models/Team"));
const Activity_1 = __importDefault(require("../models/Activity"));
const Leaderboard_1 = __importDefault(require("../models/Leaderboard"));
const Workout_1 = __importDefault(require("../models/Workout"));
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        console.log('Seed the octofit_db database with test data');
        await Promise.all([
            Activity_1.default.deleteMany({}),
            Leaderboard_1.default.deleteMany({}),
            Workout_1.default.deleteMany({}),
            User_1.default.deleteMany({}),
            Team_1.default.deleteMany({}),
        ]);
        const teams = await Team_1.default.insertMany([
            { name: 'Downtown Dashers', city: 'Seattle' },
            { name: 'Peak Pulse', city: 'Denver' },
            { name: 'Harbor Hustle', city: 'San Diego' },
        ]);
        const users = await User_1.default.insertMany([
            {
                name: 'Alicia Moreno',
                email: 'alicia.moreno@octofit.test',
                level: 'intermediate',
                goals: ['10k under 55 minutes', 'Improve weekly consistency'],
                team: teams[0]._id,
            },
            {
                name: 'Marcus Lee',
                email: 'marcus.lee@octofit.test',
                level: 'advanced',
                goals: ['Increase VO2 max', 'Top monthly leaderboard'],
                team: teams[1]._id,
            },
            {
                name: 'Priya Nair',
                email: 'priya.nair@octofit.test',
                level: 'beginner',
                goals: ['Build core strength', 'Train 4x per week'],
                team: teams[2]._id,
            },
            {
                name: 'Jonah Park',
                email: 'jonah.park@octofit.test',
                level: 'intermediate',
                goals: ['Half-marathon prep', 'Improve recovery'],
                team: teams[0]._id,
            },
            {
                name: 'Elena Rossi',
                email: 'elena.rossi@octofit.test',
                level: 'advanced',
                goals: ['Maintain 5-day training split', 'Cross-train weekly'],
                team: teams[1]._id,
            },
        ]);
        const teamUserMap = [
            { team: teams[0], user: users[0] },
            { team: teams[1], user: users[1] },
            { team: teams[2], user: users[2] },
        ];
        for (const pair of teamUserMap) {
            pair.team.captain = pair.user._id;
        }
        teams[0].membersCount = 2;
        teams[1].membersCount = 2;
        teams[2].membersCount = 1;
        await Promise.all(teams.map((team) => team.save()));
        await Activity_1.default.insertMany([
            {
                user: users[0]._id,
                type: 'run',
                durationMinutes: 48,
                caloriesBurned: 510,
                distanceKm: 8.4,
                activityDate: new Date('2026-07-18T07:15:00.000Z'),
            },
            {
                user: users[1]._id,
                type: 'cycle',
                durationMinutes: 62,
                caloriesBurned: 690,
                distanceKm: 25.6,
                activityDate: new Date('2026-07-17T12:20:00.000Z'),
            },
            {
                user: users[2]._id,
                type: 'yoga',
                durationMinutes: 35,
                caloriesBurned: 190,
                distanceKm: 0,
                activityDate: new Date('2026-07-19T18:05:00.000Z'),
            },
            {
                user: users[3]._id,
                type: 'strength',
                durationMinutes: 54,
                caloriesBurned: 430,
                distanceKm: 0,
                activityDate: new Date('2026-07-16T17:40:00.000Z'),
            },
            {
                user: users[4]._id,
                type: 'hiit',
                durationMinutes: 40,
                caloriesBurned: 470,
                distanceKm: 0,
                activityDate: new Date('2026-07-20T06:50:00.000Z'),
            },
            {
                user: users[1]._id,
                type: 'run',
                durationMinutes: 33,
                caloriesBurned: 360,
                distanceKm: 5.9,
                activityDate: new Date('2026-07-20T07:30:00.000Z'),
            },
        ]);
        await Leaderboard_1.default.insertMany([
            {
                period: '2026-07-week-3',
                metric: 'calories_burned',
                entries: [
                    { user: users[1]._id, score: 1050, rank: 1 },
                    { user: users[0]._id, score: 790, rank: 2 },
                    { user: users[4]._id, score: 740, rank: 3 },
                    { user: users[3]._id, score: 690, rank: 4 },
                    { user: users[2]._id, score: 410, rank: 5 },
                ],
            },
            {
                period: '2026-07-week-3',
                metric: 'distance_km',
                entries: [
                    { user: users[1]._id, score: 31.5, rank: 1 },
                    { user: users[0]._id, score: 8.4, rank: 2 },
                    { user: users[3]._id, score: 7.2, rank: 3 },
                    { user: users[4]._id, score: 4.8, rank: 4 },
                    { user: users[2]._id, score: 1.5, rank: 5 },
                ],
            },
        ]);
        await Workout_1.default.insertMany([
            {
                title: 'Starter Full-Body Circuit',
                focusArea: 'Full Body',
                difficulty: 'beginner',
                durationMinutes: 30,
                equipment: ['Yoga mat', 'Light dumbbells'],
                steps: [
                    '3 rounds: 12 air squats, 10 incline push-ups, 12 glute bridges',
                    'Rest 60 seconds between rounds',
                    'Finish with 5-minute mobility cooldown',
                ],
                personalizedFor: users[2]._id,
            },
            {
                title: 'Tempo 10k Builder',
                focusArea: 'Running Endurance',
                difficulty: 'intermediate',
                durationMinutes: 50,
                equipment: ['Running shoes', 'GPS watch'],
                steps: [
                    '10-minute easy warm-up jog',
                    '3 x 8-minute tempo pace with 2-minute easy jog recoveries',
                    '8-minute cooldown jog and stretching',
                ],
                personalizedFor: users[0]._id,
            },
            {
                title: 'Power Intervals Pro',
                focusArea: 'Cardio Power',
                difficulty: 'advanced',
                durationMinutes: 42,
                equipment: ['Stationary bike'],
                steps: [
                    '8-minute progressive warm-up',
                    '10 x 45-second max effort / 75-second easy spin',
                    '6-minute low-intensity cooldown',
                ],
                personalizedFor: users[1]._id,
            },
            {
                title: 'Upper Body Strength Split',
                focusArea: 'Strength',
                difficulty: 'intermediate',
                durationMinutes: 55,
                equipment: ['Bench', 'Barbell', 'Resistance bands'],
                steps: [
                    '4 sets bench press 6-8 reps',
                    '4 sets row variation 8-10 reps',
                    'Accessory superset: lateral raise and tricep extension, 3 rounds',
                ],
                personalizedFor: users[4]._id,
            },
            {
                title: 'Mobility and Recovery Flow',
                focusArea: 'Recovery',
                difficulty: 'beginner',
                durationMinutes: 25,
                equipment: ['Yoga mat', 'Foam roller'],
                steps: [
                    'Breathwork and spinal warm-up for 5 minutes',
                    'Guided hip and thoracic mobility sequence for 15 minutes',
                    'Foam rolling cooldown for 5 minutes',
                ],
                personalizedFor: users[3]._id,
            },
        ]);
        console.log('Inserted sample users, teams, activities, leaderboard, and workouts');
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
