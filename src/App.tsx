import TodoApp from "./components/TodoApp";

export function App() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white-900 text-white p-4 sm:p-6 md:p-8">
            <h1 className="text-3xl mb-6 font-bold"> Ujian Evaluasi Minggu Satu, Bulan Tiga</h1>
            <h1 className="text-3xl font-bold mb-6"> Aplikasi To-Do List Sederhana.</h1>
            <TodoApp />
        </div>
    );
};

export default App;