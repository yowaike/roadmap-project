
import React, { useState } from 'react';
import { useRoadmap } from '../context/RoadmapContext.jsx';
import RoadmapItem from './RoadmapItem.jsx';
import '../styles/RoadmapList.css';

const filters = [
  { value: 'all', label: 'Все' },
  { value: 'not-started', label: 'Не начато' },
  { value: 'in-progress', label: 'В работе' },
  { value: 'completed', label: 'Выполнено' }
];

const RoadmapList = () => {
  const { roadmap } = useRoadmap();
  const [activeFilter, setActiveFilter] = useState('all');

  if (!roadmap || !roadmap.items || roadmap.items.length === 0) {
    return (
      <div className="no-roadmap">
        <div className="no-roadmap-content">
          <h2>Добро пожаловать в трекер технологий! </h2>
          <p>Загрузите дорожную карту в формате JSON, чтобы начать отслеживание</p>
          <ul className="instructions">
            <li>Использовать кнопку "Загрузить JSON карту" выше</li>
            <li>Попробовать "Загрузить пример" для тестирования</li>
            <li>Создать свой JSON файл по образцу в <code>src/data/sample-roadmap.json</code></li>
          </ul>
        </div>
      </div>
    );
  }

const RoadmapList = () => {
  const { roadmap, addItem } = useRoadmap();

  if (!roadmap) return null;

  return (
    <div>
      <div className="add-wrapper">
        <button className="btn-add" onClick={addItem}>Добавить карточку</button>
      </div>

      <div className="roadmap-list">
        {roadmap.items.map(item => (
          <RoadmapItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};


  const filteredItems =
    activeFilter === 'all'
      ? roadmap.items
      : roadmap.items.filter(i => i.status === activeFilter);

  return (
    <div className="roadmap-container">
      <div className="roadmap-header">
        <h2>{roadmap.title}</h2>
        {roadmap.description && (
          <p className="roadmap-description">{roadmap.description}</p>
        )}

        <div className="roadmap-stats">
          <span className="stat">
            Всего тем: <strong>{roadmap.items.length}</strong>
          </span>
          <span className="stat">
            Выполнено:{' '}
            <strong>{roadmap.items.filter(i => i.status === 'completed').length}</strong>
          </span>
          <span className="stat">
            В работе:{' '}
            <strong>{roadmap.items.filter(i => i.status === 'in-progress').length}</strong>
          </span>
        </div>
      </div>

      {/* ФИЛЬТРЫ */}
      <div className="filter-buttons">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={`filter-btn ${activeFilter === f.value ? 'active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* СЕТКА */}
      <div className="roadmap-grid">
        {filteredItems.map(item => (
          <RoadmapItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default RoadmapList;
