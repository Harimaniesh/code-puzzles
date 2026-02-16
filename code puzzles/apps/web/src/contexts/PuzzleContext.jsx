import React, { createContext, useContext, useState, useEffect } from 'react';
import { puzzles } from '@/data/PuzzleData.js';

const PuzzleContext = createContext();

export const usePuzzle = () => {
  const context = useContext(PuzzleContext);
  if (!context) {
    throw new Error('usePuzzle must be used within PuzzleProvider');
  }
  return context;
};

export const PuzzleProvider = ({ children }) => {
  const [completedPuzzles, setCompletedPuzzles] = useState(new Set());
  const [points, setPoints] = useState(0);
  const [userStats, setUserStats] = useState({
    totalAttempts: 0,
    correctAnswers: 0,
    streak: 0,
    bestStreak: 0,
    lastCompletedDate: null
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('puzzleProgress');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setCompletedPuzzles(new Set(parsed.completedPuzzles || []));
        setPoints(parsed.points || 0);
        setUserStats(parsed.userStats || {
          totalAttempts: 0,
          correctAnswers: 0,
          streak: 0,
          bestStreak: 0,
          lastCompletedDate: null
        });
      } catch (error) {
        console.error('Error loading saved progress:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    const dataToSave = {
      completedPuzzles: Array.from(completedPuzzles),
      points,
      userStats
    };
    localStorage.setItem('puzzleProgress', JSON.stringify(dataToSave));
  }, [completedPuzzles, points, userStats]);

  // Calculate current level based on points
  const getCurrentLevel = () => {
    if (points < 100) return 1;
    if (points < 250) return 2;
    if (points < 500) return 3;
    if (points < 1000) return 4;
    return 5;
  };

  // Get points needed for next level
  const getPointsToNextLevel = () => {
    const currentLevel = getCurrentLevel();
    const thresholds = [100, 250, 500, 1000];
    if (currentLevel >= 5) return 0;
    return thresholds[currentLevel - 1] - points;
  };

  // Get progress percentage to next level
  const getLevelProgress = () => {
    const currentLevel = getCurrentLevel();
    const thresholds = [0, 100, 250, 500, 1000];
    if (currentLevel >= 5) return 100;
    
    const currentThreshold = thresholds[currentLevel - 1];
    const nextThreshold = thresholds[currentLevel];
    const progress = ((points - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
    return Math.min(Math.max(progress, 0), 100);
  };

  // Check if puzzle is unlocked
  const isPuzzleUnlocked = (puzzle) => {
    const currentLevel = getCurrentLevel();
    return currentLevel >= puzzle.requiredLevel;
  };

  // Complete a puzzle
  const completePuzzle = (puzzleId, earnedPoints) => {
    if (!completedPuzzles.has(puzzleId)) {
      setCompletedPuzzles(prev => new Set([...prev, puzzleId]));
      setPoints(prev => prev + earnedPoints);
      
      // Update streak
      const today = new Date().toDateString();
      const lastDate = userStats.lastCompletedDate;
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      
      let newStreak = userStats.streak;
      if (lastDate === today) {
        // Same day, keep streak
        newStreak = userStats.streak;
      } else if (lastDate === yesterday) {
        // Consecutive day, increment streak
        newStreak = userStats.streak + 1;
      } else {
        // Streak broken, reset to 1
        newStreak = 1;
      }
      
      setUserStats(prev => ({
        ...prev,
        correctAnswers: prev.correctAnswers + 1,
        streak: newStreak,
        bestStreak: Math.max(newStreak, prev.bestStreak),
        lastCompletedDate: today
      }));
    }
  };

  // Record an attempt
  const recordAttempt = (isCorrect) => {
    setUserStats(prev => ({
      ...prev,
      totalAttempts: prev.totalAttempts + 1,
      correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers
    }));
  };

  // Get available puzzles (unlocked and not completed)
  const getAvailablePuzzles = () => {
    return puzzles.filter(puzzle => 
      isPuzzleUnlocked(puzzle) && !completedPuzzles.has(puzzle.id)
    );
  };

  // Get puzzles by difficulty
  const getPuzzlesByDifficulty = (difficulty) => {
    return puzzles.filter(puzzle => puzzle.difficulty === difficulty);
  };

  // Get completion stats by difficulty
  const getCompletionByDifficulty = () => {
    const stats = {
      beginner: { completed: 0, total: 0 },
      intermediate: { completed: 0, total: 0 },
      advanced: { completed: 0, total: 0 }
    };

    puzzles.forEach(puzzle => {
      stats[puzzle.difficulty].total++;
      if (completedPuzzles.has(puzzle.id)) {
        stats[puzzle.difficulty].completed++;
      }
    });

    return stats;
  };

  // Reset progress (for testing or user request)
  const resetProgress = () => {
    setCompletedPuzzles(new Set());
    setPoints(0);
    setUserStats({
      totalAttempts: 0,
      correctAnswers: 0,
      streak: 0,
      bestStreak: 0,
      lastCompletedDate: null
    });
    localStorage.removeItem('puzzleProgress');
  };

  const value = {
    completedPuzzles,
    points,
    userStats,
    currentLevel: getCurrentLevel(),
    pointsToNextLevel: getPointsToNextLevel(),
    levelProgress: getLevelProgress(),
    completePuzzle,
    recordAttempt,
    isPuzzleUnlocked,
    getAvailablePuzzles,
    getPuzzlesByDifficulty,
    getCompletionByDifficulty,
    resetProgress,
    allPuzzles: puzzles
  };

  return (
    <PuzzleContext.Provider value={value}>
      {children}
    </PuzzleContext.Provider>
  );
};