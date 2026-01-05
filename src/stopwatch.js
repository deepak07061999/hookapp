import React, { useState, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);        // elapsed time in seconds
  const [isRunning, setIsRunning] = useState(false); // running state
  const [isPaused, setIsPaused] = useState(false);   // paused state

  useEffect(() => {
    let timer;

    if (isRunning && !isPaused) {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    // cleanup interval when paused/stopped
    return () => clearInterval(timer);
  }, [isRunning, isPaused]);

  // Handlers
  const handleStart = () => {
    setTime(0);
    setIsRunning(true);
    setIsPaused(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTime(0);
  };

  const handlePause = () => {
    if (isRunning) {
      setIsPaused(true);
    }
  };

  const handleResume = () => {
    if (isRunning && isPaused) {
      setIsPaused(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>⏱ Stopwatch</h1>
      <h2>{time} seconds</h2>
      <div style={{ marginTop: "20px" }}>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleResume}>Resume</button>
      </div>
    </div>
  );
}

export default Stopwatch;
