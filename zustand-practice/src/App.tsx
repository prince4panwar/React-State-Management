import Counter from "./Counter";
import { useCounterStore } from "./store";
import TodoList from "./TodoList";

function App() {
  const count = useCounterStore((state) => state.count);

  return (
    <div className="flex items-center gap-50">
      <button className="h-10 bg-amber-200 py-2 px-5 cursor-pointer rounded-md">
        {count}
      </button>
      <Counter />
      <TodoList />
    </div>
  );
}

export default App;
