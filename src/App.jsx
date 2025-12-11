
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RoadmapProvider } from './context/RoadmapContext.jsx';

import Header from './components/Header.jsx';
import FileHandler from './components/FileHandler.jsx';
import RoadmapList from './components/RoadmapList.jsx';
import TopicDetail from './components/TopicDetail.jsx';

import './styles/App.css';
import './styles/index.css';

function App() {
  return (
    <Router>
      <RoadmapProvider>
        <div className="app-container">
          <Header />
          <main className="main-content">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <FileHandler />
                    <RoadmapList />
                  </>
                }
              />
              <Route path="/topic/:id" element={<TopicDetail />} />
            </Routes>
          </main>
        </div>
      </RoadmapProvider>
    </Router>
  );
}

export default App;
