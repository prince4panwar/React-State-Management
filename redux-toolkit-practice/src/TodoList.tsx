import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { addTodo, removeTodo, updateTodo } from "./todolist/todoSlice";
import { useState } from "react";

export default function TodoList() {
  const [isUpdate, setUpdate] = useState<boolean>(false);
  const [todoId, setTodoId] = useState<number | null>(null);

  const todos = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  // React Hook Form
  const { register, handleSubmit, reset, setValue } = useForm();

  const handleTodo = (data) => {
    if (data.task.trim()) {
      isUpdate
        ? dispatch(updateTodo({ text: data.task, id: todoId }))
        : dispatch(addTodo(data.task));
      setUpdate(false);
      reset();
    }
  };

  const handleUpdateTodo = (id) => {
    const task = todos.find((todo) => todo.id === id).text;
    setValue("task", task);
    setTodoId(id);
    setUpdate(true);
  };

  const handleDeleteTodo = (id) => {
    setUpdate(false);
    setValue("task", "");
    dispatch(removeTodo(id));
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
