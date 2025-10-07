import React from "react";
import type { Todo } from "./TodoApp";

interface TodoItemProps {
  todo: Todo;
  hapusTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, hapusTodo, toggleTodo }) => {
  return (
    <li className="flex justify-between items-center bg-cyan-700 p-2 rounded-lg p-4 sm:p-6 md:p-8">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="mr-3"
      />
      <span
        className={`flex-1 font-bold cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.text}
      </span>
      <button
        onClick={() => hapusTodo(todo.id)}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg cursor-pointer"
      >
        Hapus
      </button>
    </li>
  );
};

export default TodoItem;
