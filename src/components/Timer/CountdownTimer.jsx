import { useState, useEffect, useRef } from "react";
import styles from "./Timer.module.css";
import { formatTime } from "../../utils/helpers";

export default function CountdownTimer() {
  const [initialTime, setInitialTime] = useState(10);
  const [remaining, setRemaining] = useState(10000);
  const [status, setStatus] = useState("idle"); 
  const intervalRef = useRef(null);
  const endTimeRef = useRef(null);

  useEffect(() => {
    const savedEnd = localStorage.getItem("timerEnd");
    const savedStatus = localStorage.getItem("timerStatus");

    if (savedEnd && savedStatus === "running") {
      const timeLeft = savedEnd - Date.now();
      if (timeLeft > 0) {
        setRemaining(timeLeft);
        setStatus("running");
        endTimeRef.current = savedEnd;
      } else {
        setStatus("completed");
        setRemaining(0);
      }
    }
  }, []);


  useEffect(() => {
    if (status !== "running") return;

    intervalRef.current = setInterval(() => {
      const timeLeft = endTimeRef.current - Date.now();

      if (timeLeft <= 0) {
        clearInterval(intervalRef.current);
        setRemaining(0);
        setStatus("completed");
        localStorage.removeItem("timerEnd");
        localStorage.removeItem("timerStatus");
      } else {
        setRemaining(timeLeft);
      }
    }, 50);

    return () => clearInterval(intervalRef.current);
  }, [status]);

  const startTimer = () => {
    const endTime = Date.now() + initialTime * 1000;
    endTimeRef.current = endTime;
    setRemaining(initialTime * 1000);
    setStatus("running");
    localStorage.setItem("timerEnd", endTime);
    localStorage.setItem("timerStatus", "running");
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setStatus("paused");
    localStorage.setItem("timerStatus", "paused");
  };

  const resumeTimer = () => {
    endTimeRef.current = Date.now() + remaining;
    setStatus("running");
    localStorage.setItem("timerEnd", endTimeRef.current);
    localStorage.setItem("timerStatus", "running");
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setStatus("idle");
    setRemaining(initialTime * 1000);
    localStorage.removeItem("timerEnd");
    localStorage.removeItem("timerStatus");
  };

  const handleInputChange = (e) => {
    const val = Math.max(1, Number(e.target.value));
    setInitialTime(val);
    if (status === "idle") setRemaining(val * 1000);
  };

  return (
    <div className={styles.container}>
      <h2>Countdown Timer</h2>

      <input
        type="number"
        value={initialTime}
        disabled={status === "running"}
        onChange={handleInputChange}
      />

      <div className={styles.display}>{formatTime(remaining)}</div>
      <p>Status: {status}</p>

      <div className={styles.buttons}>
        {status === "idle" && <button onClick={startTimer}>Start</button>}
        {status === "running" && <button onClick={pauseTimer}>Pause</button>}
        {status === "paused" && <button onClick={resumeTimer}>Resume</button>}
        <button onClick={resetTimer}>Reset</button>
      </div>

      {status === "completed" && <h3>Time’s up!</h3>}
    </div>
  );
}
