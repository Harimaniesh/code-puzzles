import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PuzzleProvider } from '@/contexts/PuzzleContext.jsx';
import { Toaster } from '@/components/ui/toaster.jsx';
import Header from '@/components/Header.jsx';
import HomePage from '@/pages/HomePage.jsx';
import PuzzleGalleryPage from '@/pages/PuzzleGalleryPage.jsx';
import PuzzleChallengePage from '@/pages/PuzzleChallengePage.jsx';
import ProgressDashboard from '@/pages/ProgressDashboard.jsx';
import LeaderboardPage from '@/pages/LeaderboardPage.jsx';

function App() {
  return (
    <PuzzleProvider>
      <Router>
        <div className="min-h-screen bg-gray-900">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/puzzles" element={<PuzzleGalleryPage />} />
            <Route path="/puzzle/:id" element={<PuzzleChallengePage />} />
            <Route path="/progress" element={<ProgressDashboard />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
          </Routes>
          <Toaster />
        </div>
      </Router>
    </PuzzleProvider>
  );
}

export default App;