import { create } from "zustand";

export type CounterStore = {
    count: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
}

export type TodoStore = {
    todos: { id: number; text: string; }[];
    addTodo: (text: string) => void;
    removeTodo: (id: number) => void;
    updateTodo: (id: number, text: string) => void;
};

export const useCounterStore = create<CounterStore>((set) => ({
    count: 0,
    increment: () => set(state => ({ count: state.count + 1 })),
    decrement: () => set(state => ({ count: state.count - 1 })),
    reset: () => set(() => ({ count: 0 })),
}));

export const useTodoStore = create<TodoStore>((set) => ({
    todos: [],
    addTodo: (text: string) => set(state => ({ todos: [...state.todos, { id: Date.now(), text }] })),
    removeTodo: (id: number) => set(state => ({ todos: state.todos.filter(t => t.id !== id)})),
    updateTodo: (id: number, text: string) => set(state => ({todos: state.todos.map(t => t.id === id? {...t, text } : t)}))
}));