import React from "react";
import TodoItem from "./TodoItems";
import type { Todo } from "./TodoApp";

interface TodoListProps {
  todos: Todo[];
  hapusTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, hapusTodo, toggleTodo }) => {
  return (
    <ul className="space-y-2">
      {todos.length === 0 && (
        <p className="text-red-500 text-center">Tidak ada daftar tugas.</p>
      )}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          hapusTodo={hapusTodo}
          toggleTodo={toggleTodo}
        />
      ))}
    </ul>
  );
};

export default TodoList;
