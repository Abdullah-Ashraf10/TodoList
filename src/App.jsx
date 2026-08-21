import "./App.css";
import TodoList from "./components/TodoList";
import { TodoProvider } from "./Contexts/TodoContext";

function App() {
  return (
    <div
      className="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#191b1f",
        height: "100vh",
        direction: "rtl",
      }}
    >
      <TodoProvider>
        <TodoList />
      </TodoProvider>
    </div>
  );
}

export default App;