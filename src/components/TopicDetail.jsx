
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoadmap } from '../context/RoadmapContext.jsx';
import StatusControls from './StatusControls.jsx';
import '../styles/TopicDetail.css';

const TopicDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getItemById, updateItem } = useRoadmap();

  const itemFromState = getItemById(id);
  const [item, setItem] = useState(itemFromState);
  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState(item?.notes ?? '');
  const [targetDate, setTargetDate] = useState(item?.targetDate ?? '');

  useEffect(() => {
    setItem(itemFromState);
    setNotes(itemFromState?.notes ?? '');
    setTargetDate(itemFromState?.targetDate ?? '');
  }, [itemFromState]);

  if (!item) {
    return (
      <div className="topic-detail">
        <div className="not-found">
          <h2>Тема не найдена</h2>
          <p>Возможно, вы перешли по неверной ссылке или карта не загружена.</p>
          <button className="btn-primary" onClick={() => navigate('/')}>Вернуться</button>
        </div>
      </div>
    );
  }

  const saveNotes = () => {
    updateItem(item.id, { notes });
    setIsEditing(false);
  };

  const changeDate = (value) => {
    setTargetDate(value);
    updateItem(item.id, { targetDate: value || null });
  };

  return (
    <div className="topic-detail">
      <div className="back-section">
        <button className="btn-back" onClick={() => navigate('/')}>← Назад к карте</button>
      </div>

      <div className="detail-content">
        <div className="detail-header">
          <div className="title-section">
            <h1>{item.title}</h1>
            <div className="topic-id">ID: {item.id}</div>
            <p className="topic-desc">{item.description}</p>
          </div>

          <StatusControls topic={item} />
        </div>

        {item.links && item.links.length > 0 && (
          <div className="detail-section">
            <h3> Полезные ресурсы</h3>
            <ul className="links-list">
              {item.links.map((l, idx) => (
                <li key={idx}>
                  <a href={l} target="_blank" rel="noreferrer" className="resource-link">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="detail-section">
          <h3> Планирование</h3>
          <div className="planning-section">
            <label className="date-label">Желаемая дата завершения</label>
            <input className="date-input" type="date" value={targetDate || ''} onChange={(e) => changeDate(e.target.value)} />
            {targetDate && (
              <div className="date-info">
                Осталось дней: {Math.max(0, Math.ceil((new Date(targetDate) - new Date()) / (1000*60*60*24)))}
              </div>
            )}
          </div>
        </div>

        <div className="detail-section">
          <div className="notes-header">
            <h3> Мои заметки</h3>
            <div className="notes-actions-header">
              {isEditing ? (
                <>
                  <button className="btn-save" onClick={saveNotes}>💾 Сохранить</button>
                  <button className="btn-cancel" onClick={() => { setIsEditing(false); setNotes(item.notes || ''); }}>Отмена</button>
                </>
              ) : (
                <button className="btn-edit" onClick={() => setIsEditing(true)}>✏️ Редактировать</button>
              )}
            </div>
          </div>

          <div className="notes-editor">
            {isEditing ? (
              <textarea className="notes-textarea" value={notes} onChange={(e) => setNotes(e.target.value)} />
            ) : (
              <div className="notes-display">
                {item.notes ? item.notes.split('\n').map((line, idx) => <p key={idx}>{line}</p>) : <div className="no-notes">Заметок пока нет</div>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetail;
