
import React from 'react';
import { useRoadmap } from '../context/RoadmapContext.jsx';
import '../styles/Header.css';

const Header = () => {
  const { roadmap, getProgress, exportRoadmap } = useRoadmap();
  const progress = getProgress();

  return (
    <header className="header">
      <div className="header-content">
        <h1>Персональный трекер технологий</h1>
        <p className="subtitle">Отслеживайте свой прогресс в изучении новых технологий</p>

        {roadmap && (
          <div className="progress-box">
            <div className="progress-info">
              <div className="progress-label">Общий прогресс</div>
              <div className="progress-number">{progress}%</div>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <div className="header-actions">
              <button className="btn btn-ghost" onClick={() => document.getElementById('file-input')?.click()}>
                Импорт карты
              </button>
              <button className="btn btn-primary" onClick={() => exportRoadmap()}>
                Экспорт прогресса
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
