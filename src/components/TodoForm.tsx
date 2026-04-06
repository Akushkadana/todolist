import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, updateTodo } from '../features/todo/todoSlice';

interface Props {
  todoToEdit?: { id: number; title: string; description?: string };
  onCancel?: () => void;
}

const TodoForm: React.FC<Props> = ({ todoToEdit, onCancel }) => {
  const [title, setTitle] = useState(todoToEdit?.title || '');
  const [description, setDescription] = useState(todoToEdit?.description || '');
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (todoToEdit) {
      // UPDATE
      dispatch(updateTodo({ id: todoToEdit.id, title, description }));
      onCancel?.();
    } else {
      // CREATE
      dispatch(addTodo({ title, description }));
    }

    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название задачи"
        required
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание (необязательно)"
      />
      <button type="submit">
        {todoToEdit ? 'Сохранить изменения' : 'Добавить задачу'}
      </button>
      {todoToEdit && <button type="button" onClick={onCancel}>Отмена</button>}
    </form>
  );
};

export default TodoForm;