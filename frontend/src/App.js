import { useEffect, useState } from "react";
import ToDo from "./components/ToDo";
import { addToDo, getAllToDo, updateToDo, deleteToDo} from "./utils/HandleApi";

function App() {
  const [toDo, setToDo] = useState([]);
  const [text, setText] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [toDoId, setToDoId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllToDo(setToDo, setLoading, setError);
  }, []);

  const updateMode = (_id, text) => {
    setIsUpdating(true);
    setToDoId(_id);
    setText(text);
  };

  if (loading) {
    return <div className="App">Loading...</div>;
  }

  if (error) {
    return <div className="App">Error: {error}</div>;
  }

  return (
    <div className="App">
      <div className="container">
        <h1>ToDo App</h1>

        <div className="top">
          <input 
            type="text" 
            placeholder="Add ToDo..."
            value={text}
            onChange={(e) => setText(e.target.value)} 
          />

          <div 
            className="add" 
            onClick={isUpdating ? 
              () => updateToDo(toDoId, text, setToDo, setText, setIsUpdating, setError) : 
              () => addToDo(text, setText, setToDo, setError)}
          >
            {isUpdating ? "Update" : "Add"}
          </div>
        </div>

        <div className="list">
          {Array.isArray(toDo) && toDo.length > 0 ? (
            toDo.map((item) => (
              <ToDo 
                key={item._id} 
                text={item.text}
                updateMode={() => updateMode(item._id, item.text)}
                deleteMode={() => deleteToDo(item._id, setToDo, setError)} 
              />
            ))
          ) : (
            <p>No todos found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;