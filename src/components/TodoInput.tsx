import React from "react";

interface TodoInputProps {
  input: string;
  setInput: (value: string) => void;
  tambahTodo: () => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ input, setInput, tambahTodo }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4 p-4 sm:p-6 md:p-8">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tambahkan daftar tugas"
        className="flex-grow p-2 rounded-lg text-white bg-gray-700"
      />
      <button
        onClick={tambahTodo}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-bold cursor-pointer"
      >
        Tambah
      </button>
    </div>
  );
};

export default TodoInput;
