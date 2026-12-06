import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { fakeFetchPb6Todos } from "../../../fakeServer/fakeAPI";


const TodosContext = createContext(null);

// Provider
function TodosProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fakeFetchPb6Todos()
      .then((response) => {
        setTodos(response.todos);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <TodosContext.Provider value={{ todos, loading, error }}>
      {children}
    </TodosContext.Provider>
  );
}

// Childs gets data from Context
function TodoList({ title }) {
  const { todos, loading, error } = useContext(TodosContext);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h3>{title}</h3>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title} — {todo.completed ? "Completed" : "Active"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SharedContext() {
  return (
    <div>
      <h2>PB6 — Współdzielenie danych (Context API)</h2>

      <TodosProvider>
        <TodoList title="Komponent A" />
        <TodoList title="Komponent B" />
      </TodosProvider>
    </div>
  );
}