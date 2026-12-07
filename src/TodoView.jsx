import { useParams } from "react-router-dom";
import TodoList from "./TodoList.jsx";

export default function TodoView({ todos, onToggle, onDelete }) {
  const { filter } = useParams();

  const visible = todos.filter((t) =>
    filter === "active" ? !t.done : filter === "completed" ? t.done : true,
  );

  return <TodoList todos={visible} onToggle={onToggle} onDelete={onDelete} />;
}
