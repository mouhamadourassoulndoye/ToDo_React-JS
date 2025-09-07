type TodoType = {
  id: number;
  title: string;
  property: "Urgent" | "Moyenne" | "Basse" | "Terminer";
  completed: boolean;
};
type TodoProps = {
  todo: TodoType;
  onDelete?: () => void;
  valider?: () => void;
};

const Todo = ({ todo, onDelete, valider }: TodoProps) => {
  return (
    <div className="card bg-base-200 shadow-md p-2 gap-4 flex flex-row ">
      {todo.title} -{" "}
      <strong
        className={`badge badge-outline badge-primary ${
          todo.property == "Urgent"
            ? "badge badge-soft badge-error"
            : todo.property == "Moyenne"
            ? "badge badge-outline badge-warning"
            : "badge badge-outline badge-success"
        }`}
      >
        {todo.property}
      </strong>
      <div className="flex-grow justify-end flex">
        <button
          className="btn btn-sm btn-outline btn-success mr-2"
          onClick={valider}
        >
          ✓
        </button>
        <button className="btn btn-sm btn-outline btn-error" onClick={onDelete}>
          ✗
        </button>
      </div>
    </div>
  );
};

export default Todo;
