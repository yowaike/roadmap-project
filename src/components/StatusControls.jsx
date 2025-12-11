
import React from 'react';
import { useRoadmap } from '../context/RoadmapContext.jsx';
import '../styles/StatusControls.css';

const statuses = [
  { value: 'not-started', label: 'Не начато' },
  { value: 'in-progress', label: 'В работе' },
  { value: 'completed', label: 'Выполнено' }
];

const StatusControls = ({ topic }) => {
  const { updateItem } = useRoadmap();

  const setStatus = (val) => {
    updateItem(topic.id, { status: val });
  };

  return (
    <aside className="status-controls">
      <div className="status-current">
        <div className="status-label">Текущий статус</div>
        <div className={`current-status status-${topic.status}`}>
          {statuses.find(s => s.value === topic.status)?.label ?? topic.status}
        </div>
      </div>

      <div className="status-options">
        <div className="options-label">Изменить на</div>

        <div className="status-buttons">
          {statuses.map(s => (
            <button
              key={s.value}
              className={`status-btn ${topic.status === s.value ? 'active' : ''} status-${s.value}`}
              onClick={() => setStatus(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default StatusControls;
