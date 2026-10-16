export default function TodoItem({ todo }) {
  return (
    <div>
      <span>{todo}</span>

      <button>
        Delete
      </button>
    </div>
  );
}