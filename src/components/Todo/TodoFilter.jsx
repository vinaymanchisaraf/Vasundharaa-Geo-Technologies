import styles from "./Todo.module.css";

export default function TodoFilter({ filter, setFilter }) {
  return (
    <div className={styles.filters}>
      <button onClick={() => setFilter("all")} className={filter === "all" ? styles.active : ""}>All</button>
      <button onClick={() => setFilter("active")} className={filter === "active" ? styles.active : ""}>Active</button>
      <button onClick={() => setFilter("completed")} className={filter === "completed" ? styles.active : ""}>Completed</button>
    </div>
  );
}
