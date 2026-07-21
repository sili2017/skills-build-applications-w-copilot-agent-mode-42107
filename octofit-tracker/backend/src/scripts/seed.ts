import mongoose from 'mongoose';

import ActivityModel from '../models/activity';
import LeaderboardModel from '../models/leaderboard';
import TeamModel from '../models/team';
import UserModel from '../models/user';
import WorkoutModel from '../models/workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      UserModel.deleteMany({}),
      TeamModel.deleteMany({}),
      ActivityModel.deleteMany({}),
      LeaderboardModel.deleteMany({}),
      WorkoutModel.deleteMany({})
    ]);

    const users = await UserModel.insertMany([
      {
        name: 'Ava Martinez',
        email: 'ava.martinez@octofit.dev',
        teamName: 'Summit Sprinters',
        level: 'advanced',
        totalPoints: 1480,
        streakDays: 19
      },
      {
        name: 'Noah Patel',
        email: 'noah.patel@octofit.dev',
        teamName: 'Core Crushers',
        level: 'intermediate',
        totalPoints: 1210,
        streakDays: 13
      },
      {
        name: 'Mia Johnson',
        email: 'mia.johnson@octofit.dev',
        teamName: 'Pulse Pacers',
        level: 'intermediate',
        totalPoints: 1105,
        streakDays: 9
      },
      {
        name: 'Liam Chen',
        email: 'liam.chen@octofit.dev',
        teamName: 'Summit Sprinters',
        level: 'beginner',
        totalPoints: 860,
        streakDays: 6
      }
    ]);

    const userByEmail = new Map(users.map((user) => [user.email, user]));

    await TeamModel.insertMany([
      {
        name: 'Summit Sprinters',
        city: 'Seattle',
        motto: 'Climb stronger every day',
        members: [
          userByEmail.get('ava.martinez@octofit.dev')?._id,
          userByEmail.get('liam.chen@octofit.dev')?._id
        ],
        weeklyPoints: 820
      },
      {
        name: 'Core Crushers',
        city: 'Austin',
        motto: 'Form first, speed second',
        members: [userByEmail.get('noah.patel@octofit.dev')?._id],
        weeklyPoints: 640
      },
      {
        name: 'Pulse Pacers',
        city: 'Denver',
        motto: 'Steady effort, big gains',
        members: [userByEmail.get('mia.johnson@octofit.dev')?._id],
        weeklyPoints: 590
      }
    ]);

    await ActivityModel.insertMany([
      {
        user: userByEmail.get('ava.martinez@octofit.dev')?._id,
        type: 'Tempo Run',
        durationMinutes: 46,
        caloriesBurned: 520,
        distanceKm: 9.4,
        notes: 'Negative splits through final 3 km.',
        performedAt: new Date('2026-07-19T07:10:00.000Z')
      },
      {
        user: userByEmail.get('noah.patel@octofit.dev')?._id,
        type: 'Strength Circuit',
        durationMinutes: 38,
        caloriesBurned: 430,
        distanceKm: 0,
        notes: 'Full-body circuit with kettlebell finisher.',
        performedAt: new Date('2026-07-19T18:30:00.000Z')
      },
      {
        user: userByEmail.get('mia.johnson@octofit.dev')?._id,
        type: 'Cycling Intervals',
        durationMinutes: 52,
        caloriesBurned: 610,
        distanceKm: 22.8,
        notes: '5 rounds at threshold pace.',
        performedAt: new Date('2026-07-20T06:40:00.000Z')
      },
      {
        user: userByEmail.get('liam.chen@octofit.dev')?._id,
        type: 'Recovery Jog',
        durationMinutes: 27,
        caloriesBurned: 260,
        distanceKm: 4.3,
        notes: 'Easy pace focused on breathing cadence.',
        performedAt: new Date('2026-07-20T17:25:00.000Z')
      }
    ]);

    await LeaderboardModel.insertMany([
      {
        period: 'weekly',
        entries: [
          {
            user: userByEmail.get('ava.martinez@octofit.dev')?._id,
            score: 510,
            rank: 1
          },
          {
            user: userByEmail.get('noah.patel@octofit.dev')?._id,
            score: 455,
            rank: 2
          },
          {
            user: userByEmail.get('mia.johnson@octofit.dev')?._id,
            score: 430,
            rank: 3
          }
        ],
        publishedAt: new Date('2026-07-20T12:00:00.000Z')
      }
    ]);

    await WorkoutModel.insertMany([
      {
        title: 'Starter Mobility Flow',
        difficulty: 'beginner',
        durationMinutes: 20,
        targetMuscles: ['hips', 'hamstrings', 'shoulders'],
        equipment: ['mat'],
        description: 'Low-impact mobility routine for recovery and range of motion.',
        isFeatured: true
      },
      {
        title: 'Engine Builder Intervals',
        difficulty: 'intermediate',
        durationMinutes: 35,
        targetMuscles: ['quadriceps', 'glutes', 'core'],
        equipment: ['treadmill', 'dumbbells'],
        description: 'Alternating run intervals and dumbbell complexes for conditioning.',
        isFeatured: true
      },
      {
        title: 'Power Peak Session',
        difficulty: 'advanced',
        durationMinutes: 50,
        targetMuscles: ['chest', 'back', 'core', 'legs'],
        equipment: ['barbell', 'bench', 'pull-up bar'],
        description: 'Heavy compound lifts with sprint finisher for max output.',
        isFeatured: false
      }
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
