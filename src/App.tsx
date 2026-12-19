import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AiAssistantFab } from './components/AiAssistantFab';
import { Header } from './components/Header';
import { AppProvider } from './context/AppContext';
import { AchievementsPage } from './pages/AchievementsPage';
import { AiAssistantPage } from './pages/AiAssistantPage';
import { CreateTopicPage } from './pages/CreateTopicPage';
import { GamePage } from './pages/GamePage';
import { HomePage } from './pages/HomePage';
import { MemoryMatchPage } from './pages/MemoryMatchPage';
import { SubjectGradesPage } from './pages/SubjectGradesPage';
import { TopicDetailPage } from './pages/TopicDetailPage';
import { TopicsListPage } from './pages/TopicsListPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/subject/:subjectId" element={<SubjectGradesPage />} />
              <Route path="/subject/:subjectId/grade/:grade" element={<TopicsListPage />} />
              <Route
                path="/subject/:subjectId/grade/:grade/topic/:topicId"
                element={<TopicDetailPage />}
              />
              <Route
                path="/subject/:subjectId/grade/:grade/topic/:topicId/game/:gameId"
                element={<GamePage />}
              />
              <Route path="/ai-assistant" element={<AiAssistantPage />} />
              <Route path="/ai-assistant/:projectId" element={<AiAssistantPage />} />
              <Route path="/memory-match" element={<MemoryMatchPage />} />
              <Route path="/juftini-top" element={<Navigate to="/memory-match" replace />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/create" element={<CreateTopicPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <AiAssistantFab />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
