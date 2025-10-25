import React, { useState, useEffect, useRef } from 'react';
import './BreathingApp.css';

const BreathingApp = () => {
  const [isPreparation, setIsPreparation] = useState(false);
  const [preparationTime, setPreparationTime] = useState(70); // 1:10 en segundos
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathCount, setBreathCount] = useState(0);
  const [currentPhase, setCurrentPhase] = useState('inhale');
  const [breathingText, setText] = useState('PREPARADO');
  const [phaseTime, setPhaseTime] = useState(5);
  
  // Volúmenes
  const [volumeMeditation, setVolumeMeditation] = useState(50);
  const [volumeBreath, setVolumeBreath] = useState(50);
  
  // Referencias de audio
  const meditationAudioRef = useRef(null);
  const inhaleAudioRef = useRef(null);
  const exhaleAudioRef = useRef(null);
  
  // Un solo intervalo principal
  const mainIntervalRef = useRef(null);
  
  // Contadores internos
  const internalCounterRef = useRef({ preparationTime: 70, phaseTime: 5, currentPhase: 'inhale' });
  
  useEffect(() => {
    // Configurar volúmenes iniciales
    if (meditationAudioRef.current) {
      meditationAudioRef.current.volume = volumeMeditation / 100;
      meditationAudioRef.current.load(); // Precargar
    }
    if (inhaleAudioRef.current) {
      inhaleAudioRef.current.volume = volumeBreath / 100;
      inhaleAudioRef.current.load(); // Precargar
    }
    if (exhaleAudioRef.current) {
      exhaleAudioRef.current.volume = volumeBreath / 100;
      exhaleAudioRef.current.load(); // Precargar
    }
    
    // Cleanup al desmontar
    return () => {
      if (mainIntervalRef.current) {
        clearInterval(mainIntervalRef.current);
      }
    };
  }, []);
  
  useEffect(() => {
    if (meditationAudioRef.current) {
      meditationAudioRef.current.volume = volumeMeditation / 100;
    }
  }, [volumeMeditation]);
  
  useEffect(() => {
    if (inhaleAudioRef.current) {
      inhaleAudioRef.current.volume = volumeBreath / 100;
    }
    if (exhaleAudioRef.current) {
      exhaleAudioRef.current.volume = volumeBreath / 100;
    }
  }, [volumeBreath]);
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Función auxiliar para reproducir audio de forma segura en móviles
  const playAudioSafe = async (audioRef) => {
    if (!audioRef.current) return;
    
    try {
      // Pausar y resetear posición
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      
      // Esperar un momento para que el audio esté listo
      await new Promise(resolve => setTimeout(resolve, 50));
      
      // Intentar reproducir
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('Error al reproducir audio:', error);
          // Reintentar después de un momento
          setTimeout(() => {
            audioRef.current.play().catch(e => console.log('Reintento fallido:', e));
          }, 100);
        });
      }
    } catch (error) {
      console.log('Error en playAudioSafe:', error);
    }
  };
  
  const startPreparation = () => {
    // Limpiar cualquier intervalo existente
    if (mainIntervalRef.current) {
      clearInterval(mainIntervalRef.current);
    }
    
    // Inicializar estados
    setIsPreparation(true);
    setIsBreathing(false);
    setPreparationTime(70);
    setText('PREPÁRATE...');
    setBreathCount(0);
    
    // Resetear contador interno
    internalCounterRef.current = { preparationTime: 70, phaseTime: 5, currentPhase: 'inhale' };
    
    // Iniciar audio de meditación inmediatamente
    if (meditationAudioRef.current) {
      meditationAudioRef.current.currentTime = 0;
      meditationAudioRef.current.play().catch(e => console.log('Error reproduciendo meditación:', e));
    }
    
    // Un solo intervalo que controla todo
    mainIntervalRef.current = setInterval(() => {
      internalCounterRef.current.preparationTime -= 1;
      setPreparationTime(internalCounterRef.current.preparationTime);
      
      // Cuando termina la preparación, cambiar a respiración
      if (internalCounterRef.current.preparationTime <= 0) {
        clearInterval(mainIntervalRef.current);
        setIsPreparation(false);
        setIsBreathing(true);
        internalCounterRef.current.phaseTime = 5;
        setPhaseTime(5);
        setCurrentPhase('inhale');
        setText('INHALA');
        
        // Reproducir primer audio de inhalación
        if (inhaleAudioRef.current) {
          inhaleAudioRef.current.currentTime = 0;
          inhaleAudioRef.current.play().catch(e => console.log('Error:', e));
        }
        
        // Iniciar ciclo de respiración
        setTimeout(() => {
          startBreathingCycle();
        }, 100);
      }
    }, 1000);
  };
  
  const startBreathingCycle = () => {
    // Esta función maneja el ciclo de respiración después de la preparación
    mainIntervalRef.current = setInterval(() => {
      internalCounterRef.current.phaseTime -= 1;
      setPhaseTime(internalCounterRef.current.phaseTime);
      
      // Cuando termina una fase, cambiar a la siguiente
      if (internalCounterRef.current.phaseTime <= 0) {
        if (internalCounterRef.current.currentPhase === 'inhale') {
          // Cambiar a exhalar
          internalCounterRef.current.currentPhase = 'exhale';
          internalCounterRef.current.phaseTime = 5;
          setCurrentPhase('exhale');
          setPhaseTime(5);
          setText('EXHALA');
          setBreathCount(prev => prev + 1);
          
          // Reproducir audio de exhalación
          if (exhaleAudioRef.current) {
            exhaleAudioRef.current.currentTime = 0;
            exhaleAudioRef.current.play().catch(e => console.log('Error:', e));
          }
        } else {
          // Cambiar a inhalar
          internalCounterRef.current.currentPhase = 'inhale';
          internalCounterRef.current.phaseTime = 5;
          setCurrentPhase('inhale');
          setPhaseTime(5);
          setText('INHALA');
          
          // Reproducir audio de inhalación
          if (inhaleAudioRef.current) {
            inhaleAudioRef.current.currentTime = 0;
            inhaleAudioRef.current.play().catch(e => console.log('Error:', e));
          }
        }
      }
    }, 1000);
  };
  
  const pauseSession = () => {
    // Limpiar intervalo principal
    if (mainIntervalRef.current) {
      clearInterval(mainIntervalRef.current);
      mainIntervalRef.current = null;
    }
    
    setIsPreparation(false);
    setIsBreathing(false);
    setText('PAUSADO');
    
    // Pausar todos los audios
    if (meditationAudioRef.current) {
      meditationAudioRef.current.pause();
    }
    if (inhaleAudioRef.current) {
      inhaleAudioRef.current.pause();
    }
    if (exhaleAudioRef.current) {
      exhaleAudioRef.current.pause();
    }
  };
  
  const resumeSession = () => {
    // Continuar audio de meditación
    if (meditationAudioRef.current) {
      meditationAudioRef.current.play().catch(e => console.log('Error:', e));
    }
    
    if (preparationTime > 0) {
      // Reanudar preparación
      setIsPreparation(true);
      setText('PREPÁRATE...');
      internalCounterRef.current.preparationTime = preparationTime;
      
      mainIntervalRef.current = setInterval(() => {
        internalCounterRef.current.preparationTime -= 1;
        setPreparationTime(internalCounterRef.current.preparationTime);
        
        if (internalCounterRef.current.preparationTime <= 0) {
          setIsPreparation(false);
          setIsBreathing(true);
          internalCounterRef.current.phaseTime = 5;
          setPhaseTime(5);
          setCurrentPhase('inhale');
          setText('INHALA');
          
          if (inhaleAudioRef.current) {
            inhaleAudioRef.current.currentTime = 0;
            inhaleAudioRef.current.play().catch(e => console.log('Error:', e));
          }
        }
      }, 1000);
    } else {
      // Reanudar respiración
      setIsBreathing(true);
      internalCounterRef.current.phaseTime = phaseTime;
      internalCounterRef.current.currentPhase = currentPhase;
      
      if (currentPhase === 'inhale') {
        setText('INHALA');
        if (inhaleAudioRef.current) {
          inhaleAudioRef.current.currentTime = 0;
          inhaleAudioRef.current.play().catch(e => console.log('Error:', e));
        }
      } else {
        setText('EXHALA');
        if (exhaleAudioRef.current) {
          exhaleAudioRef.current.currentTime = 0;
          exhaleAudioRef.current.play().catch(e => console.log('Error:', e));
        }
      }
      
      startBreathingCycle();
    }
  };
  
  const resetSession = () => {
    // Limpiar intervalo principal
    if (mainIntervalRef.current) {
      clearInterval(mainIntervalRef.current);
      mainIntervalRef.current = null;
    }
    
    // Resetear todos los estados
    setIsPreparation(false);
    setIsBreathing(false);
    setPreparationTime(70);
    setBreathCount(0);
    setCurrentPhase('inhale');
    setText('PREPARADO');
    setPhaseTime(5);
    
    // Resetear contador interno
    internalCounterRef.current = { preparationTime: 70, phaseTime: 5, currentPhase: 'inhale' };
    
    // Detener y resetear todos los audios
    if (meditationAudioRef.current) {
      meditationAudioRef.current.pause();
      meditationAudioRef.current.currentTime = 0;
    }
    if (inhaleAudioRef.current) {
      inhaleAudioRef.current.pause();
      inhaleAudioRef.current.currentTime = 0;
    }
    if (exhaleAudioRef.current) {
      exhaleAudioRef.current.pause();
      exhaleAudioRef.current.currentTime = 0;
    }
  };
  
  const handleStart = () => {
    if (!isPreparation && !isBreathing) {
      startPreparation();
    } else {
      pauseSession();
    }
  };
  
  const skipIntro = () => {
    // Saltar el audio a 1:10 (70 segundos)
    if (meditationAudioRef.current) {
      meditationAudioRef.current.currentTime = 70;
    }
    
    // Limpiar intervalo de preparación
    if (mainIntervalRef.current) {
      clearInterval(mainIntervalRef.current);
    }
    
    // Saltar directamente a la fase de respiración
    setIsPreparation(false);
    setIsBreathing(true);
    setPreparationTime(0);
    setPhaseTime(5);
    setCurrentPhase('inhale');
    setText('INHALA');
    
    // Resetear contador interno
    internalCounterRef.current = { preparationTime: 0, phaseTime: 5, currentPhase: 'inhale' };
    
    // Reproducir primer audio de inhalación
    if (inhaleAudioRef.current) {
      inhaleAudioRef.current.currentTime = 0;
      inhaleAudioRef.current.play().catch(e => console.log('Error:', e));
    }
    
    // Iniciar ciclo de respiración inmediatamente
    setTimeout(() => {
      startBreathingCycle();
    }, 100);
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
          <p className="subtitle">Respiración Somática</p>
        </div>
        
        {isPreparation && (
          <div className="preparation-timer">
            <h2>Comienza en:</h2>
            <div className="timer-display">{formatTime(preparationTime)}</div>
          </div>
        )}
        
        <div className="breathing-circle-container">
          <div className={`flower-of-life ${currentPhase === 'inhale' && isBreathing ? 'inhaling' : ''}`}>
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
          <div className={`breathing-text ${isBreathing ? 'pulsing' : ''}`}>{breathingText}</div>
          {isBreathing && (
            <div className="phase-timer">{phaseTime}s</div>
          )}
        </div>
        
        <div className="counter">
          Respiraciones: <span className="breath-count">{breathCount}</span>
        </div>
        
        <div className="controls">
          <button 
            className={`btn ${isPreparation || isBreathing ? 'btn-pause' : 'btn-start'}`}
            onClick={handleStart}
          >
            {isPreparation || isBreathing ? 'PAUSAR' : breathCount > 0 ? 'CONTINUAR' : 'INICIAR'}
          </button>
          <button 
            className="btn btn-skip"
            onClick={skipIntro}
            disabled={!isPreparation && !isBreathing}
          >
            SALTAR INTRO
          </button>
          <button 
            className="btn btn-reset"
            onClick={resetSession}
            disabled={!isPreparation && !isBreathing && breathCount === 0}
          >
            REINICIAR
          </button>
        </div>
        
        <div className="audio-controls">
          <div className="audio-control-group">
            <label className="audio-label">🎵 Meditación Guiada</label>
            <div className="volume-container">
              <span className="volume-icon">🔊</span>
              <input 
                type="range" 
                className="volume-slider" 
                min="0" 
                max="100" 
                value={volumeMeditation}
                onChange={(e) => setVolumeMeditation(Number(e.target.value))}
              />
              <span className="volume-value">{volumeMeditation}%</span>
            </div>
          </div>
          
          <div className="audio-control-group">
            <label className="audio-label">🫁 Inhala / Exhala</label>
            <div className="volume-container">
              <span className="volume-icon">🔊</span>
              <input 
                type="range" 
                className="volume-slider" 
                min="0" 
                max="100" 
                value={volumeBreath}
                onChange={(e) => setVolumeBreath(Number(e.target.value))}
              />
              <span className="volume-value">{volumeBreath}%</span>
            </div>
          </div>
        </div>
        
        <div className="instructions">
          <h3>📖 Instrucciones</h3>
          <p>• <strong>Inhala</strong> por la nariz durante 5 segundos</p>
          <p>• <strong>Exhala</strong> por la nariz durante 5 segundos</p>
          <p>• Visualiza que el aire masajea tu corazón o abdomen</p>
          <p>• Mantén un ritmo constante y relajado</p>
          <div className="pattern-info">
            Patrón: <span className="pattern-highlight">5 seg inhalar - 5 seg exhalar</span>
          </div>
        </div>
      </div>
      
      {/* Audio elements */}
      <audio ref={meditationAudioRef} preload="auto">
        <source src="/assets/audio/RESPIRACION_SOMATICA.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={inhaleAudioRef} preload="auto">
        <source src="/assets/audio/inala.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={exhaleAudioRef} preload="auto">
        <source src="/assets/audio/exala.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default BreathingApp;
