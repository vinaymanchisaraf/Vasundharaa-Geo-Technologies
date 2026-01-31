import styles from "./Todo.module.css";

export default function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <li className={`${styles.todoItem} ${todo.completed ? styles.completed : ""}`}>
      <span>
        {todo.text} <strong>({todo.priority})</strong>
      </span>

      <div>
        <button onClick={() => toggleComplete(todo.id)}>
          {todo.completed ? "Undo" : "Done"}
        </button>
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </li>
  );
}
