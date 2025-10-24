import React, { useState } from 'react';
import './BreathingApp.css';

// Esta es una página de prueba para ver la animación de respiración directamente
const BreathingTestPage = () => {
  const [isInhaling, setIsInhaling] = useState(false);
  const [phaseTime] = useState(5);
  const [breathCount] = useState(5);

  const togglePhase = () => {
    setIsInhaling(!isInhaling);
  };

  return (
    <div className="breathing-container">
      <div className="breathing-content">
        <div className="logo-container">
          <div className="logo-header">
            <img src="/assets/images/logo.png" alt="Academia Cortex Logo" className="logo-image" />
            <div className="logo-text-container">
              <h1 className="logo-text">ACADEMIA</h1>
              <h1 className="logo-text">CORTEX</h1>
            </div>
          </div>
          <p className="subtitle">Respiración Somática - Vista de Prueba</p>
        </div>
        
        <div className="breathing-circle-container">
          <div className={`flower-of-life ${isInhaling ? 'inhaling' : ''}`}>
            <svg className="flower-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              {/* Centro */}
              <circle cx="100" cy="100" r="30" className="petal center-petal" />
              
              {/* Primera capa - 6 pétalos */}
              <circle cx="100" cy="70" r="30" className="petal" />
              <circle cx="126" cy="85" r="30" className="petal" />
              <circle cx="126" cy="115" r="30" className="petal" />
              <circle cx="100" cy="130" r="30" className="petal" />
              <circle cx="74" cy="115" r="30" className="petal" />
              <circle cx="74" cy="85" r="30" className="petal" />
              
              {/* Segunda capa - 6 pétalos */}
              <circle cx="100" cy="40" r="30" className="petal outer-petal" />
              <circle cx="152" cy="70" r="30" className="petal outer-petal" />
              <circle cx="152" cy="130" r="30" className="petal outer-petal" />
              <circle cx="100" cy="160" r="30" className="petal outer-petal" />
              <circle cx="48" cy="130" r="30" className="petal outer-petal" />
              <circle cx="48" cy="70" r="30" className="petal outer-petal" />
            </svg>
          </div>
          <div className={`breathing-text pulsing`}>
            {isInhaling ? 'INHALA' : 'EXHALA'}
          </div>
          <div className="phase-timer">{phaseTime}s</div>
        </div>
        
        <div className="counter">
          Respiraciones: <span className="breath-count">{breathCount}</span>
        </div>
        
        <div className="controls">
          <button 
            className="btn btn-start"
            onClick={togglePhase}
          >
            {isInhaling ? 'CAMBIAR A EXHALAR' : 'CAMBIAR A INHALAR'}
          </button>
        </div>
        
        <div style={{color: 'white', marginTop: '20px', textAlign: 'center'}}>
          <p>Estado actual: {isInhaling ? 'Inhalando (Flor expandida)' : 'Exhalando (Flor normal)'}</p>
        </div>
      </div>
    </div>
  );
};

export default BreathingTestPage;
