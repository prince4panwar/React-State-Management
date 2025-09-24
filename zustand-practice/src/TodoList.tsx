import { useForm, type FieldValues } from "react-hook-form";
import { useTodoStore } from "./store";
import { useState } from "react";

export default function TodoList() {
  const todos = useTodoStore((state) => state.todos);
  const addTodo = useTodoStore((state) => state.addTodo);
  const removeTodo = useTodoStore((state) => state.removeTodo);
  const updateTodo = useTodoStore((state) => state.updateTodo);

  const [isUpdate, setUpdate] = useState<boolean>(false);
  const [todoId, setTodoId] = useState<number>(0);

  // React Hook Form
  const { register, handleSubmit, reset, setValue } = useForm();
  const handleTodo = (data: FieldValues) => {
    isUpdate ? updateTodo(todoId, data.task) : addTodo(data.task);
    setUpdate(false);
    reset();
  };

  const handleDeleteTodo = (id: number) => {
    removeTodo(id);
    setUpdate(false);
    reset();
  };

  const handleUpdateTodo = (id: number) => {
    setValue("task", todos.find((todo) => todo.id === id)?.text);
    setUpdate(true);
    setTodoId(id);
  };

  return (
    <div className="max-h-screen bg-gray-200 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Todo List
        </h1>

        {/* Input Area */}
        <form onSubmit={handleSubmit(handleTodo)} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a new task..."
            {...register("task")}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg cursor-pointer hover:bg-indigo-900 transition"
          >
            {isUpdate ? "Update" : "Add"}
          </button>
        </form>

        {/* Todo Items with Scrollbar */}
        <div className="max-h-72 overflow-y-auto">
          <ul className="space-y-3">
            {todos?.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between p-1 bg-gray-50 rounded-lg border"
              >
                <div className="flex items-center gap-2">
                  <span
                    onClick={() => handleUpdateTodo(item.id)}
                    className="text-gray-700 font-semibold hover:text-red-900 cursor-pointer"
                  >
                    {item.text}
                  </span>
                </div>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded-lg cursor-pointer hover:bg-red-900 transition"
                  onClick={() => handleDeleteTodo(item.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
          <span>{todos.length} tasks total</span>
        </div>
      </div>
    </div>
  );
}
