import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

interface Props {
  id: number;
  onClose: () => void;
}

const TodoDetail: React.FC<Props> = ({ id, onClose }) => {
  // Получаем конкретную задачу по ID через useSelector
  const todo = useSelector((state: RootState) =>
    state.todos.todos.find((t) => t.id === id)
  );

  if (!todo) return <p>Задача не найдена</p>;

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '20px 0' }}>
      <h2>Детали задачи #{todo.id}</h2>
      <p><strong>Название:</strong> {todo.title}</p>
      <p><strong>Описание:</strong> {todo.description || 'Нет описания'}</p>
      <p><strong>Статус:</strong> {todo.completed ? '✅ Выполнено' : '⏳ В процессе'}</p>

      <button onClick={onClose}>Закрыть</button>
    </div>
  );
};

export default TodoDetail;