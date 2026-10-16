export default function TodoForm({ todo, setTodo, addTodo }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter a todo..."
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button onClick={addTodo}>
        Add Todo
      </button>
    </div>
  );
}