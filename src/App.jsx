import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Form/UserForm";
import ProgressBarSystem from "./components/ProgressBar/ProgressBarSystem";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1 className="title">Vasundharaa Geo Technologies Dashboard</h1>

      <div className="grid">
        <div className="card"><TodoApp /></div>
        <div className="card"><UserForm /></div>
        <div className="card"><ProgressBarSystem /></div>
        <div className="card"><CountdownTimer /></div>
        <div className="card"><SearchList /></div>
      </div>
    </div>
  );
}
