import { useAtom } from "jotai";
import { selectedTodoAtom } from "../atoms/todoAtoms";

function InfoModal() {
  const [selectedTodo, setSelectedTodo] = useAtom(selectedTodoAtom);

  if (!selectedTodo) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>Todo Info</h2>
        <p>
          <strong>Title:</strong> {selectedTodo.title}
        </p>
        <p>
          <strong>Description:</strong> {selectedTodo.description}
        </p>
        <p>
          <strong>Status:</strong>{" "}
          {selectedTodo.completed ? "Completed" : "Pending"}
        </p>
        <button onClick={() => setSelectedTodo(null)}>Close</button>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle: React.CSSProperties = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "10px",
  minWidth: "300px",
};

export default InfoModal;
