import { useState } from "react";
import styles from "./ProgressBar.module.css";
import { clamp } from "../../utils/helpers";

export default function ProgressBarSystem() {
  const [values, setValues] = useState([20, 40, 60]);

  const handleChange = (index, newValue) => {
    const updated = [...values];
    updated[index] = clamp(Number(newValue));
    setValues(updated);
  };

  const average =
    values.reduce((sum, val) => sum + val, 0) / values.length;

  const getColor = (val) => {
    if (val < 40) return "#e53935";
    if (val < 70) return "#fbc02d";
    return "#43a047";
  };

  return (
    <div className={styles.container}>
      <h2>Progress Bar System</h2>

      <div className={styles.inputs}>
        {values.map((val, index) => (
          <input
            key={index}
            type="number"
            min="0"
            max="100"
            value={val}
            onChange={(e) => handleChange(index, e.target.value)}
          />
        ))}
      </div>

      <div className={styles.mainBar}>
        <div
          className={styles.fill}
          style={{
            width: `${average}%`,
            backgroundColor: getColor(average),
          }}
        >
          {Math.round(average)}%
        </div>
      </div>

      <div className={styles.subBars}>
        {values.map((val, index) => (
          <div key={index} className={styles.subBar}>
            <div
              className={styles.fill}
              style={{
                width: `${val}%`,
                backgroundColor: getColor(val),
              }}
            >
              {val}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
