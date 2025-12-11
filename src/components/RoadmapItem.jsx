
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRoadmap } from '../context/RoadmapContext.jsx';
import '../styles/RoadmapItem.css';

const statusInfo = {
  'not-started': { label: 'Не начато', color: '#bfc7cc' },    
  'in-progress': { label: 'В работе', color: '#8b86ff' },     
  'completed': { label: 'Выполнено', color: '#ef7b76' }       
};

const RoadmapItem = ({ item }) => {
  const navigate = useNavigate();
  const { setCurrentItemId } = useRoadmap();

  const info = statusInfo[item.status] || { label: item.status, color: '#bfc7cc' };

  const openDetail = () => {
    setCurrentItemId(item.id);
    navigate(`/topic/${item.id}`);
  };

  return (
    <article
      className="roadmap-item"
      onClick={openDetail}
      style={{ borderLeftColor: info.color }}
      aria-label={`Тема: ${item.title}`}
    >
      {/* Основное содержимое карточки  */}
      <div className="item-content">
        <div className="item-header">
          <h3 className="item-title">{item.title}</h3>
          <span
            className="status-badge"
            style={{
              background: info.color,
              color: '#fff',
              boxShadow: '0 6px 18px rgba(0,0,0,0.05)'
            }}
          >
            {info.label}
          </span>
        </div>

        <p className="item-description">{item.description}</p>

        {item.links && item.links.length > 0 && (
          <div className="item-links">
            <span className="links-label">Ресурсы:</span>
            <div className="links-container">
              {item.links.slice(0, 2).map((l, idx) => (
                <a
                  key={idx}
                  href={l}
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noreferrer"
                  className="link-item"
                >
                   Ресурс {idx + 1}
                </a>
              ))}
              {item.links.length > 2 && (
                <span className="more-links">+{item.links.length - 2} ещё</span>
              )}
            </div>
          </div>
        )}

        {item.notes && item.notes.length > 0 && (
          <div className="item-notes-preview">
            <span className="notes-label">Мои заметки:</span>
            <p className="notes-text">
              {item.notes.length > 120 ? item.notes.slice(0, 120) + '...' : item.notes}
            </p>
          </div>
        )}
      </div>

      {/* Футер: кнопка всегда внизу слева */}
      <div className="item-footer">
        <button
          className="item-details-btn"
          onClick={(e) => { e.stopPropagation(); openDetail(); }}
          aria-label={`Открыть подробности: ${item.title}`}
        >
          Открыть подробности → 
        </button>
      </div>
    </article>
  );
};

export default RoadmapItem;
