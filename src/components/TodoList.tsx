import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleTodo, deleteTodo } from '../features/todo/todoSlice';
import TodoForm from './TodoForm';
import TodoDetail from './TodoDetail';

const TodoList: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos.todos);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [detailId, setDetailId] = useState<number | null>(null);

  const todoToEdit = todos.find(t => t.id === editingId);

  return (
    <div>
      <h1>Todo List </h1>

      <TodoForm 
        todoToEdit={todoToEdit ? { id: todoToEdit.id, title: todoToEdit.title, description: todoToEdit.description } : undefined}
        onCancel={() => setEditingId(null)}
      />

      <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ margin: '10px 0' }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.title}
            </span>

            <button onClick={() => setDetailId(todo.id)}>Подробнее</button>
            <button onClick={() => setEditingId(todo.id)}>Редактировать</button>
            <button onClick={() => dispatch(deleteTodo(todo.id))}>Удалить</button>
          </li>
        ))}
      </ul>

      {detailId && (
        <TodoDetail 
          id={detailId} 
          onClose={() => setDetailId(null)} 
        />
      )}
    </div>
  );
};

export default TodoList;