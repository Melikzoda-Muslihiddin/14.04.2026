import TodoForm from "./components/TodoForm.tsx"
import TodoTable from "./components/TodoTable.tsx"
import SearchBar from "./components/SearchBar.tsx"
import InfoModal from "./components/InfoModal.tsx"
import EditModal from "./components/EditModal.tsx"

const App = () => {
  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
      <h1>Todo Table with Jotai</h1>
      <TodoForm />
      <SearchBar />
      <TodoTable />
      <InfoModal />
      <EditModal />
    </div>
  )
}

export default App
