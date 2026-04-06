import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  description?: string;   // для детали
}

interface TodoState {
  todos: Todo[];
  nextId: number;
}

const initialState: TodoState = {
  todos: [],
  nextId: 1,
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // CREATE
    addTodo: (state, action: PayloadAction<{ title: string; description?: string }>) => {
      state.todos.push({
        id: state.nextId,
        title: action.payload.title,
        completed: false,
        description: action.payload.description,
      });
      state.nextId += 1;
    },

    // UPDATE (toggle completed)
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },

    // UPDATE (edit title + description)
    updateTodo: (state, action: PayloadAction<{ id: number; title: string; description?: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.title;
        if (action.payload.description !== undefined) {
          todo.description = action.payload.description;
        }
      }
    },

    // DELETE
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    },
  },
});

export const { addTodo, toggleTodo, updateTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;