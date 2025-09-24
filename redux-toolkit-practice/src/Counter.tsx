import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./counter/counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-2">
      <div className="flex justify-center items-center gap-2">
        <button
          className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <button className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md">
          {count}
        </button>
        <button
          className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>
      </div>
      <div className="flex justify-center">
        <button
          className="bg-amber-200 py-2 px-5 cursor-pointer rounded-md"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
