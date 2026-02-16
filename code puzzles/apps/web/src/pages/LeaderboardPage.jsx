import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, TrendingUp, Target } from 'lucide-react';
import { usePuzzle } from '@/contexts/PuzzleContext.jsx';

const LeaderboardPage = () => {
  const { points, currentLevel, completedPuzzles, userStats } = usePuzzle();

  // Mock leaderboard data (in a real app, this would come from a backend)
  const leaderboardData = [
    { rank: 1, name: 'CodeMaster', points: 850, level: 5, puzzlesSolved: 18 },
    { rank: 2, name: 'DevNinja', points: 720, level: 4, puzzlesSolved: 16 },
    { rank: 3, name: 'BugHunter', points: 680, level: 4, puzzlesSolved: 15 },
    { rank: 4, name: 'LogicWizard', points: 590, level: 3, puzzlesSolved: 13 },
    { rank: 5, name: 'SyntaxGuru', points: 520, level: 3, puzzlesSolved: 12 },
    { rank: 6, name: 'You', points: points, level: currentLevel, puzzlesSolved: completedPuzzles.size },
    { rank: 7, name: 'CodeNewbie', points: 380, level: 3, puzzlesSolved: 10 },
    { rank: 8, name: 'DebugPro', points: 340, level: 2, puzzlesSolved: 9 },
    { rank: 9, name: 'AlgoExpert', points: 290, level: 2, puzzlesSolved: 8 },
    { rank: 10, name: 'JSLearner', points: 240, level: 2, puzzlesSolved: 7 }
  ];

  // Sort by points and update ranks
  const sortedLeaderboard = [...leaderboardData]
    .sort((a, b) => b.points - a.points)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));

  const userEntry = sortedLeaderboard.find(entry => entry.name === 'You');

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-amber-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-600" />;
      default:
        return <span className="text-gray-500 font-bold">#{rank}</span>;
    }
  };

  const personalStats = [
    {
      label: 'Your Rank',
      value: `#${userEntry?.rank || '-'}`,
      icon: Trophy,
      color: 'from-amber-500 to-orange-500'
    },
    {
      label: 'Total Points',
      value: points,
      icon: Target,
      color: 'from-purple-500 to-pink-500'
    },
    {
      label: 'Puzzles Solved',
      value: completedPuzzles.size,
      icon: Award,
      color: 'from-cyan-500 to-blue-500'
    },
    {
      label: 'Accuracy',
      value: userStats.totalAttempts > 0
        ? `${((userStats.correctAnswers / userStats.totalAttempts) * 100).toFixed(1)}%`
        : '0%',
      icon: TrendingUp,
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{`Leaderboard - Rank #${userEntry?.rank || '-'} - Programming Language Puzzles`}</title>
        <meta name="description" content="See how you rank against other learners. Compete for the top spot on the leaderboard!" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Leaderboard
              </span>
            </h1>
            <p className="text-xl text-gray-400">
              Compete with other learners and climb to the top!
            </p>
          </motion.div>

          {/* Personal Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {personalStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.color} bg-opacity-10 backdrop-blur-sm border border-gray-800/50 p-6`}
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

          {/* Leaderboard Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl overflow-hidden"
          >
            <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-700/50">
              <h2 className="text-xl font-bold text-white">Top Performers</h2>
            </div>
            
            <div className="divide-y divide-gray-800/50">
              {sortedLeaderboard.map((entry, index) => (
                <motion.div
                  key={entry.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className={`px-6 py-4 transition-colors ${
                    entry.name === 'You'
                      ? 'bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-l-4 border-cyan-500'
                      : 'hover:bg-gray-800/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 flex items-center justify-center">
                        {getRankIcon(entry.rank)}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className={`font-bold ${
                          entry.name === 'You' ? 'text-cyan-400' : 'text-white'
                        }`}>
                          {entry.name}
                          {entry.name === 'You' && (
                            <span className="ml-2 text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                              You
                            </span>
                          )}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Level {entry.level} • {entry.puzzlesSolved} puzzles solved
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-400" />
                      <span className="text-xl font-bold text-amber-400">
                        {entry.points}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Motivational Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              Keep Learning!
            </h3>
            <p className="text-gray-400">
              Solve more puzzles to climb the leaderboard and reach the top!
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default LeaderboardPage;