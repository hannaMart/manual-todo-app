
import { useEffect, useState } from "react";
import { fakeFetchPb6Todos } from "../../../fakeServer/fakeAPI";

// Komponent A
function TodoList({ todos }) {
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

// Komponent B
function TodoTotal({ todos }) {
  return (
    <div>
      <h3>Komponent B — Liczba zadań</h3>
      <p>Łączna liczba zadań: {todos.length}</p>
    </div>
  );
}

// Komponent C
function TodoStats({ todos }) {
  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  const active = todos.filter(
    (todo) => !todo.completed
  ).length;
  return (
    <div>
      <h3>Komponent C - Statystyka zadań</h3>
      <p>Completed: {completed}</p>
      <p>Active: {active}</p>
    </div>
  );
}


export default function RepresentationsProps() {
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

  if (loading) return <p>Ładowanie...</p>;
  if (error) return <p>Błąd: {error}</p>;

  return (
    <div>
      <h2>PB6 - Różne prezentacje wspólnych danych (Props)</h2>
      <TodoList todos={todos} />
      <TodoTotal todos={todos} />
      <TodoStats todos={todos} />
    </div>
  );
}
