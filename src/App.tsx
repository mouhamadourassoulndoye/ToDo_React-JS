import { useState, useEffect } from "react";
import Todo from "./Todo";

type Property = "Urgent" | "Moyenne" | "Basse" | "Terminer";
type Todo = {
  id: number;
  title: string;
  property: Property;
  completed: boolean;
};

function App() {
  const [inputValue, setInputValue] = useState<string>("");
  const [selectValue, setSelectValue] = useState<Property>("Moyenne");

  // lazy initialization pour éviter JSON.parse à chaque render
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const ajouterTodo = () => {
    if (inputValue.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now(),
      title: inputValue,
      property: selectValue,
      completed: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setInputValue("");
    setSelectValue("Moyenne");
  };

  const [filter, setFilter] = useState<Property | "Tous">("Tous");
  const [filteredTodos, setFilteredTodos] = useState<Todo[]>(todos);

  useEffect(() => {
    if (filter === "Tous") {
      setFilteredTodos(todos);
    } else {
      setFilteredTodos(todos.filter((todo) => todo.property === filter));
    }
  }, [todos, filter]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectValue(e.target.value as Property);
  };
  const supprimerTodo = (id: number) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };
  const validerTodo = (id: number) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id !== id) return todo;
      const completed = !todo.completed;
      const property: Property = completed
        ? "Terminer"
        : todo.property === "Terminer"
        ? "Moyenne"
        : todo.property;
      return { ...todo, completed, property };
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };
  const comptTermine = todos.filter(
    (todo) => todo.property === "Terminer"
  ).length;
  const totalTodos = todos.length;
  const comptUrgent = todos.filter((todo) => todo.property === "Urgent").length;
  const comptMoyenne = todos.filter(
    (todo) => todo.property === "Moyenne"
  ).length;
  const comptBasse = todos.filter((todo) => todo.property === "Basse").length;

  return (
    <div className="container">
      <div className="flex justify-center">
        <div className="w-4/5 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
          {/* Zone input */}
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Type here"
              value={inputValue}
              className="w-full input"
              onChange={handleInputChange}
            />
            <select
              value={selectValue}
              onChange={handleSelectChange}
              className="select w-full"
            >
              <option value="Urgent">Urgent</option>
              <option value="Moyenne">Moyenne</option>
              <option value="Basse">Basse</option>
              <option value="Terminer">Terminer</option>
            </select>
            <button className="btn btn-primary" onClick={ajouterTodo}>
              Ajouter
            </button>
          </div>
          {/* Zone filtre */}
          <div className="flex gap-2 flex-wrap">
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setFilter("Tous")}
            >
              Tous{` (${totalTodos})`}
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setFilter("Urgent")}
            >
              Urgent{` (${comptUrgent})`}
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setFilter("Moyenne")}
            >
              Moyenne{` (${comptMoyenne})`}
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setFilter("Basse")}
            >
              Basse{` (${comptBasse})`}
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setFilter("Terminer")}
            >
              Terminer{` (${comptTermine})`}
            </button>
          </div>

          {/* Zone affichage */}
          <div className="space-y-2 flex-1 h-fit">
            {filteredTodos.map((todo) => (
              <Todo
                todo={todo}
                onDelete={() => supprimerTodo(todo.id)}
                valider={() => validerTodo(todo.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
