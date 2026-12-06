
import { createContext, useContext, useEffect, useState } from "react";
import { fakeFetchPb6Todos } from "../../../fakeServer/fakeAPI";

// Wspólny kontekst
const TodosContext = createContext(null);

// Provider pobiera i przechowuje wspólne dane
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

// Komponent A - lista zadań
function TodoList() {
  const { todos } = useContext(TodosContext);

  return (
    <div>
      <h3>Komponent A - Lista zadań</h3>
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

// Komponent B - liczba zadań
function TodoTotal() {
  const { todos } = useContext(TodosContext);
  return (
    <div>
      <h3>Komponent B - Liczba zadań</h3>
      <p>Łączna liczba zadań: {todos.length}</p>
    </div>
  );
}

// Komponent C - statystyka zadań
function TodoStats() {
  const { todos } = useContext(TodosContext);

  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  const active = todos.filter(
    (todo) => !todo.completed
  ).length;

  return (
    <div>
      <h3>Komponent C — Statystyka zadań</h3>
      <p>Completed: {completed}</p>
      <p>Active: {active}</p>
    </div>
  );
}

// Zawartoć strony kozystająca ze wspólnego kontekstu
function RepresentationsContent() {
  const { loading, error } = useContext(TodosContext);

  if (loading) return <p>Ładowanie...</p>;
  if (error) return <p>Błąd: {error}</p>;
  return (
    <div>
      <h2>PB6 - Różne prezentacje wspólnych danych (Context API)</h2>
      <TodoList />
      <TodoTotal />
      <TodoStats />
    </div>
  );
}


export default function RepresentationsContext() {
  return (
    <TodosProvider>
      <RepresentationsContent />
    </TodosProvider>
  );
}
