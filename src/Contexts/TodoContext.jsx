import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const TodoContext = createContext();

const initialTodos = [
  {
    id: uuidv4(),
    title: "عنوان المهمة الأولى",
    details: "تفاصيل المهمة الأولى",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "عنوان المهمة الثانية",
    details: "تفاصيل المهمة الثانية",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "عنوان المهمة الثالثة",
    details: "تفاصيل المهمة الثالثة",
    isCompleted: false,
  },
];

export function TodoProvider({ children }) {
  // GET TODOS FROM LOCAL STORAGE
  const [todos, setTodos] = useState(() => {
    const localStorageTodos = localStorage.getItem("todos");

    if (localStorageTodos) {
      return JSON.parse(localStorageTodos);
    }

    return initialTodos;
  });

  // SAVE TODOS TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // CHECK
  function handleCheckClick(todoId) {
    setTodos((currentTodos) => {
      return currentTodos.map((todo) => {
        if (todo.id === todoId) {
          return {
            ...todo,
            isCompleted: !todo.isCompleted,
          };
        }

        return todo;
      });
    });
  }

  // DELETE
  function handleDeleteClick(todoId) {
    setTodos((currentTodos) => {
      return currentTodos.filter((todo) => {
        return todo.id !== todoId;
      });
    });
  }

  // UPDATE
  function handleUpdateClick(todoId, updatedTodo) {
    setTodos((currentTodos) => {
      return currentTodos.map((todo) => {
        if (todo.id === todoId) {
          return {
            ...todo,
            title: updatedTodo.title,
            details: updatedTodo.details,
          };
        }

        return todo;
      });
    });
  }

  // ADD
  function handleAddClick(titleInput) {
    if (titleInput.trim() === "") return;

    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "تفاصيل المهمة الجديدة",
      isCompleted: false,
    };

    setTodos((currentTodos) => [...currentTodos, newTodo]);
  }

  return (
    <TodoContext.Provider
      value={{
        todos,
        handleCheckClick,
        handleDeleteClick,
        handleUpdateClick,
        handleAddClick,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  return useContext(TodoContext);
}