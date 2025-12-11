
import React, { createContext, useContext, useState, useEffect } from 'react';

const RoadmapContext = createContext();

export const useRoadmap = () => useContext(RoadmapContext);

export const RoadmapProvider = ({ children }) => {
  const [roadmap, setRoadmap] = useState(null);
  const [currentItemId, setCurrentItemId] = useState(null);
  const [error, setError] = useState(null);

const addItem = () => {
  setRoadmap(prev => {
    if (!prev) return prev;

    const newItem = {
      id: Date.now(), 
      title: "Новая тема",
      description: "",
      status: "not-started",
      links: [],
      notes: "",
      targetDate: null
    };

    return {
      ...prev,
      items: [...prev.items, newItem]
    };
  });
};


  
  const loadRoadmap = (data) => {
    try {
      const d = typeof data === 'string' ? JSON.parse(data) : data;
      if (!d || (!d.items && !d.topics)) {
        throw new Error('Неверная структура JSON — ожидается поле items (массив).');
      }

      
      const items = Array.isArray(d.items) ? d.items : d.topics;

      
      const normalized = {
        ...d,
        items: items.map((it, idx) => ({
          id: it.id ?? String(idx + 1),
          title: it.title ?? `Тема ${idx + 1}`,
          description: it.description ?? '',
          links: Array.isArray(it.links) ? it.links : [],
          status: it.status ?? 'not-started',
          notes: it.notes ?? '',
          targetDate: it.targetDate ?? null,
          ...it
        }))
      };

      setRoadmap(normalized);
      setError(null);
    } catch (err) {
      setError(err.message || 'Ошибка загрузки JSON');
      alert('Ошибка загрузки карты: ' + (err.message || err));
    }
  };

  
  const updateItem = (id, updates) => {
    setRoadmap(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        items: prev.items.map(it => (String(it.id) === String(id) ? { ...it, ...updates } : it))
      };
    });
  };

  
  const exportRoadmap = (filename = 'roadmap-export.json') => {
    if (!roadmap) {
      alert('Нет данных для экспорта');
      return;
    }
    const dataStr = JSON.stringify(roadmap, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  
  const getProgress = () => {
    if (!roadmap || !Array.isArray(roadmap.items) || roadmap.items.length === 0) return 0;
    const total = roadmap.items.length;
    const completed = roadmap.items.filter(i => i.status === 'completed' || i.status === 'Выполнено' || i.status === 'done').length;
    return Math.round((completed / total) * 100);
  };

  
  const getItemById = (id) => {
    if (!roadmap) return null;
    return roadmap.items.find(it => String(it.id) === String(id)) || null;
  };

  
  useEffect(() => {
    if (roadmap) {
      try {
        localStorage.setItem('roadmap_saved', JSON.stringify(roadmap));
      } catch (e) {}
    }
  }, [roadmap]);

 
  useEffect(() => {
    try {
      const saved = localStorage.getItem('roadmap_saved');
      if (saved) {
        loadRoadmap(JSON.parse(saved));
      }
    } catch (e) {}
    
  }, []);

  return (
    <RoadmapContext.Provider
      value={{
        roadmap,
        loadRoadmap,
        updateItem,
        exportRoadmap,
        getProgress,
        getItemById,
        currentItemId,
        setCurrentItemId,
        addItem,
        error,
        setError
      }}
    >
      {children}
    </RoadmapContext.Provider>
  );
};
