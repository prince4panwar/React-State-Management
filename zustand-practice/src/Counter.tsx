import { useCounterStore } from "./store";

function Counter() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-2">
      <div className="flex justify-center items-center gap-2">
        <button
          className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md"
          onClick={increment}
        >
          Increment
        </button>
        <button className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md">
          {count}
        </button>
        <button
          className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md"
          onClick={decrement}
        >
          Decrement
        </button>
      </div>
      <div className="flex justify-center">
        <button
          className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md"
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
