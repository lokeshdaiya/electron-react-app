import React from 'react';
import './TitleBar.css';

const TitleBar: React.FC = () => {
  const handleMinimize = () => {
    window.electronAPI.window.minimize();
  };

  const handleMaximize = () => {
    window.electronAPI.window.maximize();
  };

  const handleClose = () => {
    window.electronAPI.window.close();
  };

  return (
    <div className="title-bar">
      <div className="title-bar-title">
        Electron React App
      </div>
      <div className="title-bar-controls">
        <button 
          className="title-bar-button minimize"
          onClick={handleMinimize}
          aria-label="Minimize"
        >
          &#8722;
        </button>
        <button 
          className="title-bar-button maximize"
          onClick={handleMaximize}
          aria-label="Maximize"
        >
          &#9633;
        </button>
        <button 
          className="title-bar-button close"
          onClick={handleClose}
          aria-label="Close"
        >
          &#10005;
        </button>
      </div>
    </div>
  );
};

export default TitleBar;
