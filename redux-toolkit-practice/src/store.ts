import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counter/counterSlice'
import todoReducer from './todolist/todoSlice'; // Add the TodoSlice here if you want to include it in your app

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todo: todoReducer, // Add the TodoSlice here if you want to include it in your app
  },
})
