import { useAtom } from "jotai";
import {
  filteredTodosAtom,
  todosAtom,
  selectedTodoAtom,
  editTodoAtom,
} from "../atoms/todoAtoms";
import type { Todo } from "../types/todo";

function TodoTable() {
  const [filteredTodos] = useAtom(filteredTodosAtom);
  const [todos, setTodos] = useAtom(todosAtom);
  const [, setSelectedTodo] = useAtom(selectedTodoAtom);
  const [, setEditTodo] = useAtom(editTodoAtom);

  function handleDelete(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleToggleStatus(id: number) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function handleInfo(todo: Todo) {
    setSelectedTodo(todo);
  }

  function handleEdit(todo: Todo) {
    setEditTodo(todo);
  }

  return (
    <table border={1} cellPadding={10} cellSpacing={0} width="100%">
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {filteredTodos.map((todo) => (
          <tr key={todo.id}>
            <td>{todo.title}</td>
            <td>{todo.description}</td>
            <td>{todo.completed ? "Completed" : "Pending"}</td>
            <td>
              <button onClick={() => handleInfo(todo)}>Info</button>{" "}
              <button onClick={() => handleEdit(todo)}>Edit</button>{" "}
              <button onClick={() => handleDelete(todo.id)}>Delete</button>{" "}
              <button onClick={() => handleToggleStatus(todo.id)}>
                Toggle Status
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TodoTable;
