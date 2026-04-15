import type { Todo } from "../types/todo";
import { atom} from "jotai";

const initialTodos: Todo[] = [
  {
    id: 1,
    title: "Malim",
    description: "Gareni opitniyay",
    completed: false,
  },
  {
    id: 2,
    title: "Usto",
    description: "Meshava xay",
    completed: true,
  },
  {
    id: 3,
    title: "Taxist",
    description:"Staji baland",
    completed: false,
  },
];

export const todosAtom = atom<Todo[]>(initialTodos);
export const searchAtom = atom("")
export const selectedTodoAtom = atom<Todo | null >(null)
export const editTodoAtom = atom<Todo | null>(null)

export const filteredTodosAtom = atom((get) => {
    const todos = get(todosAtom)
    const search = get(searchAtom)

    return todos.filter(
        (todo)=>{
            todo.title.toLowerCase().includes(search) || todo.description.toLowerCase().includes(search)
        }
    )
})