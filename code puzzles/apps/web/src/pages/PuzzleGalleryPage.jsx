import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { usePuzzle } from '@/contexts/PuzzleContext.jsx';
import PuzzleCard from '@/components/PuzzleCard.jsx';
import { Button } from '@/components/ui/button.jsx';

const PuzzleGalleryPage = () => {
  const navigate = useNavigate();
  const { allPuzzles } = usePuzzle();
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const difficulties = ['all', 'beginner', 'intermediate', 'advanced'];
  const categories = ['all', 'code-completion', 'debugging', 'logic', 'syntax'];

  const filteredPuzzles = allPuzzles.filter(puzzle => {
    const matchesDifficulty = selectedDifficulty === 'all' || puzzle.difficulty === selectedDifficulty;
    const matchesCategory = selectedCategory === 'all' || puzzle.category === selectedCategory;
    const matchesSearch = puzzle.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         puzzle.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesCategory && matchesSearch;
  });

  const handlePuzzleClick = (puzzle) => {
    navigate(`/puzzle/${puzzle.id}`);
  };

  return (
    <>
      <Helmet>
        <title>{`Puzzle Gallery (${filteredPuzzles.length}) - Programming Language Puzzles`}</title>
        <meta name="description" content="Browse our collection of programming puzzles. Filter by difficulty and category to find the perfect challenge for your skill level." />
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
                Puzzle Gallery
              </span>
            </h1>
            <p className="text-xl text-gray-400">
              Choose your challenge and start solving!
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white">Filters</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search puzzles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>

              {/* Difficulty Filter */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Difficulty</label>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map(diff => (
                    <Button
                      key={diff}
                      onClick={() => setSelectedDifficulty(diff)}
                      variant={selectedDifficulty === diff ? 'default' : 'outline'}
                      className={`capitalize ${
                        selectedDifficulty === diff
                          ? 'bg-cyan-500 hover:bg-cyan-600 text-white'
                          : 'border-gray-700 text-gray-400 hover:bg-gray-800'
                      }`}
                    >
                      {diff}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <Button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      variant={selectedCategory === cat ? 'default' : 'outline'}
                      className={`capitalize text-xs ${
                        selectedCategory === cat
                          ? 'bg-purple-500 hover:bg-purple-600 text-white'
                          : 'border-gray-700 text-gray-400 hover:bg-gray-800'
                      }`}
                    >
                      {cat.replace('-', ' ')}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-800">
              <p className="text-sm text-gray-400">
                Showing <span className="text-cyan-400 font-bold">{filteredPuzzles.length}</span> of{' '}
                <span className="text-white font-bold">{allPuzzles.length}</span> puzzles
              </p>
            </div>
          </motion.div>

          {/* Puzzle Grid */}
          {filteredPuzzles.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredPuzzles.map((puzzle, index) => (
                <motion.div
                  key={puzzle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <PuzzleCard puzzle={puzzle} onClick={handlePuzzleClick} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-gray-500 mb-4">No puzzles found</p>
              <p className="text-gray-600">Try adjusting your filters</p>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default PuzzleGalleryPage;