import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Trophy, Target, Zap, TrendingUp, Award, Flame } from 'lucide-react';
import { usePuzzle } from '@/contexts/PuzzleContext.jsx';

const ProgressDashboard = () => {
  const {
    points,
    currentLevel,
    completedPuzzles,
    userStats,
    levelProgress,
    pointsToNextLevel,
    getCompletionByDifficulty
  } = usePuzzle();

  const completionStats = getCompletionByDifficulty();
  const accuracy = userStats.totalAttempts > 0
    ? ((userStats.correctAnswers / userStats.totalAttempts) * 100).toFixed(1)
    : 0;

  const stats = [
    {
      label: 'Total Points',
      value: points,
      icon: Trophy,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'from-amber-500/10 to-orange-500/10',
      borderColor: 'border-amber-500/20'
    },
    {
      label: 'Current Level',
      value: currentLevel,
      icon: Target,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-500/10 to-pink-500/10',
      borderColor: 'border-purple-500/20'
    },
    {
      label: 'Puzzles Solved',
      value: completedPuzzles.size,
      icon: Zap,
      color: 'from-cyan-500 to-blue-500',
      bgColor: 'from-cyan-500/10 to-blue-500/10',
      borderColor: 'border-cyan-500/20'
    },
    {
      label: 'Accuracy',
      value: `${accuracy}%`,
      icon: TrendingUp,
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-500/10 to-teal-500/10',
      borderColor: 'border-emerald-500/20'
    }
  ];

  const achievements = [
    {
      title: 'First Steps',
      description: 'Complete your first puzzle',
      achieved: completedPuzzles.size >= 1,
      icon: Award
    },
    {
      title: 'Getting Started',
      description: 'Complete 5 puzzles',
      achieved: completedPuzzles.size >= 5,
      icon: Trophy
    },
    {
      title: 'On Fire',
      description: 'Maintain a 3-day streak',
      achieved: userStats.streak >= 3,
      icon: Flame
    },
    {
      title: 'Level Up',
      description: 'Reach Level 2',
      achieved: currentLevel >= 2,
      icon: Target
    },
    {
      title: 'Perfectionist',
      description: 'Achieve 90% accuracy',
      achieved: parseFloat(accuracy) >= 90,
      icon: TrendingUp
    },
    {
      title: 'Master',
      description: 'Complete 10 puzzles',
      achieved: completedPuzzles.size >= 10,
      icon: Award
    }
  ];

  return (
    <>
      <Helmet>
        <title>{`Progress Dashboard - Level ${currentLevel} - Programming Language Puzzles`}</title>
        <meta name="description" content="Track your learning progress, view achievements, and see your puzzle-solving statistics." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Your Progress
              </span>
            </h1>
            <p className="text-xl text-gray-400">
              Track your journey to becoming a programming master
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.bgColor} backdrop-blur-sm border ${stat.borderColor} p-6`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-10`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
                  <p className="text-gray-400">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Level Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Level Progress</h2>
                <p className="text-gray-400">
                  {pointsToNextLevel > 0
                    ? `${pointsToNextLevel} points to Level ${currentLevel + 1}`
                    : 'Maximum level reached!'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Level {currentLevel}
                </p>
              </div>
            </div>
            
            <div className="relative h-6 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-white drop-shadow-lg">
                  {levelProgress.toFixed(0)}%
                </span>
              </div>
            </div>
          </motion.div>

          {/* Difficulty Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Completion by Difficulty</h2>
            <div className="space-y-6">
              {Object.entries(completionStats).map(([difficulty, stats], index) => {
                const percentage = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;
                const colors = {
                  beginner: { bar: 'from-emerald-500 to-teal-500', text: 'text-emerald-400' },
                  intermediate: { bar: 'from-amber-500 to-orange-500', text: 'text-amber-400' },
                  advanced: { bar: 'from-rose-500 to-pink-500', text: 'text-rose-400' }
                };
                
                return (
                  <div key={difficulty}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`capitalize font-medium ${colors[difficulty].text}`}>
                        {difficulty}
                      </span>
                      <span className="text-gray-400 text-sm">
                        {stats.completed} / {stats.total}
                      </span>
                    </div>
                    <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r ${colors[difficulty].bar} rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className={`p-4 rounded-xl border ${
                      achievement.achieved
                        ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30'
                        : 'bg-gray-800/30 border-gray-700/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        achievement.achieved
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-gray-700/50 text-gray-500'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-bold mb-1 ${
                          achievement.achieved ? 'text-white' : 'text-gray-500'
                        }`}>
                          {achievement.title}
                        </h3>
                        <p className={`text-sm ${
                          achievement.achieved ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Streak Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-8"
          >
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-orange-500/20">
                <Flame className="w-8 h-8 text-orange-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {userStats.streak} Day Streak
                </h3>
                <p className="text-gray-400">
                  Best streak: {userStats.bestStreak} days
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ProgressDashboard;