
import React, { useRef } from 'react';
import { useRoadmap } from '../context/RoadmapContext.jsx';
import sampleRoadmap from '../data/sample-roadmap.json'; 
import '../styles/FileHandler.css';

const FileHandler = () => {
  const { loadRoadmap, roadmap } = useRoadmap();
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(ev.target.result);
        loadRoadmap(json);
      } catch (err) {
        alert('Неверный JSON-файл. Проверьте структуру.');
      }
    };
    reader.readAsText(file);
  };

  const loadSample = async () => {
    try {
      const resp = await fetch('/src/data/sample-roadmap.json');
      const json = await resp.json();
      loadRoadmap(json);
    } catch (err) {
      alert('Не удалось загрузить пример.');
    }
  };

  return (
    <div className="file-handler">
      <input
        id="file-input"
        ref={inputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFile}
        style={{ display: 'none' }}
      />
      <div className="file-actions">
        <button className="btn btn-secondary" onClick={() => inputRef.current?.click()}>
           Загрузить JSON карту
        </button>
      </div>
    </div>
  );
};

export default FileHandler;
