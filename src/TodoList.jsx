import { TodoItem } from "./TodoItem";

export function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (<ul className="todo-list">
    {todos.length === 0 && <li>No Todos</li>}
    {todos.map((todo) => {
      return (
        <TodoItem
          {...todo}
          id={todo.id}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      );
    })}
  </ul>);
}
