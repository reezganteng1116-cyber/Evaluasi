import React, { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const tambahTodo = () => {
    if (input.trim() === "") return;
    const todoBaru: Todo = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTodos([...todos, todoBaru]);
    setInput("");
  };

  const hapusTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filterTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="bg-cyan-800 p-8 rounded-2xl shadow-lg w-full max-w-md mx-auto p-4 sm:p-6 md:p-8">
      <h1 className="text-2xl font-bold mb-4 text-center text-cyan-300">
        Aplikasi To-Do List
      </h1>

      <TodoInput
        input={input}
        setInput={setInput}
        tambahTodo={tambahTodo}
      />

      <div className="flex flex-wrap justify-center gap-2 mb-4">
        <button
          className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
            filter === "all" ? "bg-cyan-500" : "bg-gray-500"
          }`}
          onClick={() => setFilter("all")}
        >
          Semua
        </button>
        <button
          className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
            filter === "active" ? "bg-cyan-500" : "bg-gray-500"
          }`}
          onClick={() => setFilter("active")}
        >
          Aktif
        </button>
        <button
          className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
            filter === "completed" ? "bg-cyan-500" : "bg-gray-500"
          }`}
          onClick={() => setFilter("completed")}
        >
          Selesai
        </button>
      </div>

      <TodoList
        todos={filterTodos}
        hapusTodo={hapusTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
};

export default TodoApp;
