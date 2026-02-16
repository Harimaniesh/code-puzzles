import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Trophy, Code, Bug, Puzzle, Zap } from 'lucide-react';
import { getDifficultyColor, getCategoryIcon } from '@/data/PuzzleData.js';
import { usePuzzle } from '@/contexts/PuzzleContext.jsx';

const PuzzleCard = ({ puzzle, onClick }) => {
  const { isPuzzleUnlocked, completedPuzzles } = usePuzzle();
  const isUnlocked = isPuzzleUnlocked(puzzle);
  const isCompleted = completedPuzzles.has(puzzle.id);

  const getCategoryIconComponent = (category) => {
    switch (category) {
      case 'code-completion':
        return <Code className="w-4 h-4" />;
      case 'debugging':
        return <Bug className="w-4 h-4" />;
      case 'logic':
        return <Puzzle className="w-4 h-4" />;
      case 'syntax':
        return <Zap className="w-4 h-4" />;
      default:
        return <Code className="w-4 h-4" />;
    }
  };

  return (
    <motion.div
      whileHover={isUnlocked ? { scale: 1.02, y: -4 } : {}}
      whileTap={isUnlocked ? { scale: 0.98 } : {}}
      onClick={() => isUnlocked && onClick(puzzle)}
      className={`relative overflow-hidden rounded-xl border backdrop-blur-sm transition-all duration-300 ${
        isUnlocked
          ? 'bg-gray-900/50 border-gray-700/50 hover:border-cyan-500/50 cursor-pointer'
          : 'bg-gray-900/30 border-gray-800/30 cursor-not-allowed opacity-60'
      } ${isCompleted ? 'ring-2 ring-emerald-500/30' : ''}`}
    >
      {/* Gradient overlay on hover */}
      {isUnlocked && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-pink-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300"
          initial={false}
        />
      )}

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              {getCategoryIconComponent(puzzle.category)}
            </div>
            <span className="text-xs text-gray-500 uppercase tracking-wider">
              {puzzle.category.replace('-', ' ')}
            </span>
          </div>
          
          {isCompleted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="p-1.5 rounded-full bg-emerald-500/20"
            >
              <Trophy className="w-4 h-4 text-emerald-400" />
            </motion.div>
          )}
          
          {!isUnlocked && (
            <div className="p-1.5 rounded-full bg-gray-700/50">
              <Lock className="w-4 h-4 text-gray-500" />
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className={`text-lg font-bold mb-2 ${
          isUnlocked ? 'text-white' : 'text-gray-600'
        }`}>
          {puzzle.title}
        </h3>

        {/* Description */}
        <p className={`text-sm mb-4 line-clamp-2 ${
          isUnlocked ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {puzzle.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
            getDifficultyColor(puzzle.difficulty)
          }`}>
            {puzzle.difficulty}
          </span>
          
          <div className="flex items-center gap-1.5 text-amber-400">
            <Trophy className="w-4 h-4" />
            <span className="text-sm font-bold">{puzzle.points}</span>
          </div>
        </div>

        {/* Lock overlay */}
        {!isUnlocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px]">
            <div className="text-center">
              <Lock className="w-8 h-8 text-gray-500 mx-auto mb-2" />
              <p className="text-xs text-gray-500 font-medium">
                Reach Level {puzzle.requiredLevel}
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PuzzleCard;