import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, CheckCircle2, XCircle, Lightbulb, ArrowRight } from 'lucide-react';
import { usePuzzle } from '@/contexts/PuzzleContext.jsx';
import { getDifficultyColor } from '@/data/PuzzleData.js';
import { Button } from '@/components/ui/button.jsx';
import { useToast } from '@/components/ui/use-toast.js';

const PuzzleChallengePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { allPuzzles, completePuzzle, recordAttempt, completedPuzzles, isPuzzleUnlocked } = usePuzzle();
  
  const puzzle = allPuzzles.find(p => p.id === parseInt(id));
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (!puzzle) {
      navigate('/puzzles');
      return;
    }
    
    if (!isPuzzleUnlocked(puzzle)) {
      toast({
        title: "Puzzle Locked",
        description: `Reach Level ${puzzle.requiredLevel} to unlock this puzzle.`,
        variant: "destructive"
      });
      navigate('/puzzles');
    }
  }, [puzzle, isPuzzleUnlocked, navigate, toast]);

  if (!puzzle) return null;

  const isAlreadyCompleted = completedPuzzles.has(puzzle.id);

  const handleSubmit = () => {
    if (selectedAnswer === null) {
      toast({
        title: "No Answer Selected",
        description: "Please select an answer before submitting.",
        variant: "destructive"
      });
      return;
    }

    const correct = selectedAnswer === puzzle.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
    setShowExplanation(true);
    recordAttempt(correct);

    if (correct && !isAlreadyCompleted) {
      completePuzzle(puzzle.id, puzzle.points);
      toast({
        title: "🎉 Correct!",
        description: `You earned ${puzzle.points} points!`,
      });
    } else if (correct && isAlreadyCompleted) {
      toast({
        title: "Already Completed",
        description: "You've already solved this puzzle!",
      });
    } else {
      toast({
        title: "Incorrect",
        description: "Try again or check the explanation.",
        variant: "destructive"
      });
    }
  };

  const handleNextPuzzle = () => {
    const currentIndex = allPuzzles.findIndex(p => p.id === puzzle.id);
    const nextPuzzle = allPuzzles[currentIndex + 1];
    
    if (nextPuzzle) {
      navigate(`/puzzle/${nextPuzzle.id}`);
      setSelectedAnswer(null);
      setShowResult(false);
      setShowExplanation(false);
    } else {
      navigate('/puzzles');
    }
  };

  const handleReset = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    setShowExplanation(false);
  };

  return (
    <>
      <Helmet>
        <title>{`${puzzle.title} - Programming Language Puzzles`}</title>
        <meta name="description" content={puzzle.description} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Button
              onClick={() => navigate('/puzzles')}
              variant="outline"
              className="border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Puzzles
            </Button>
          </motion.div>

          {/* Puzzle Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 mb-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{puzzle.title}</h1>
                <p className="text-gray-400">{puzzle.description}</p>
              </div>
              {isAlreadyCompleted && (
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-medium text-emerald-400">Completed</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(puzzle.difficulty)}`}>
                {puzzle.difficulty}
              </span>
              <div className="flex items-center gap-2 text-amber-400">
                <Trophy className="w-5 h-5" />
                <span className="font-bold">{puzzle.points} points</span>
              </div>
            </div>
          </motion.div>

          {/* Code Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-900/80 backdrop-blur-sm border border-gray-800/50 rounded-2xl overflow-hidden mb-6"
          >
            <div className="bg-gray-800/50 px-6 py-3 border-b border-gray-700/50">
              <p className="text-sm text-gray-400">Challenge</p>
            </div>
            <div className="p-6">
              <p className="text-lg text-white mb-4">{puzzle.question}</p>
              {puzzle.code && (
                <div className="bg-gray-950/50 rounded-lg p-4 border border-gray-800/50">
                  <pre className="text-cyan-400 font-mono text-sm overflow-x-auto">
                    <code>{puzzle.code}</code>
                  </pre>
                </div>
              )}
            </div>
          </motion.div>

          {/* Answer Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 mb-6"
          >
            <h2 className="text-xl font-bold text-white mb-4">Select Your Answer</h2>
            <div className="space-y-3">
              {puzzle.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => !showResult && setSelectedAnswer(index)}
                  disabled={showResult}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    selectedAnswer === index
                      ? showResult
                        ? isCorrect
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-rose-500 bg-rose-500/10'
                        : 'border-cyan-500 bg-cyan-500/10'
                      : showResult && index === puzzle.correctAnswer
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-gray-700 bg-gray-800/30 hover:border-gray-600'
                  } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">{option}</span>
                    {showResult && (
                      <>
                        {index === puzzle.correctAnswer && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        )}
                        {selectedAnswer === index && !isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-400" />
                        )}
                      </>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Explanation */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 mb-6"
              >
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Explanation</h3>
                    <p className="text-gray-300 leading-relaxed">{puzzle.explanation}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            {!showResult ? (
              <Button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </Button>
            ) : (
              <>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-gray-700 text-white hover:bg-gray-800 px-8 py-6 text-lg rounded-xl"
                >
                  Try Again
                </Button>
                <Button
                  onClick={handleNextPuzzle}
                  className="bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white px-8 py-6 text-lg rounded-xl"
                >
                  Next Puzzle
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PuzzleChallengePage;