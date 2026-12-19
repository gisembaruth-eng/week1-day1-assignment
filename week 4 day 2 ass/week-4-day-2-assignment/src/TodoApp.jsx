
import { useState } from "react";

function TodoApp() {

    // 1. State variables
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");
    const [filter, setFilter] = useState("All");

    // 2. Add a new task
    const addTodo = () => {

        if (input.trim() === "") {
            return;
        }

        const newTodo = {
            id: Date.now(),
            text: input,
            completed: false
        };

        setTodos([...todos, newTodo]);

        setInput("");
    };

    // 3. Mark task completed or active
    const toggleTodo = (id) => {

        setTodos(
            todos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );

    };

    // 4. Delete a task
    const deleteTodo = (id) => {

        setTodos(
            todos.filter((todo) => todo.id !== id)
        );

    };

    // 5. Filter tasks
    const filteredTodos = todos.filter((todo) => {

        if (filter === "Active") {
            return !todo.completed;
        }

        if (filter === "Completed") {
            return todo.completed;
        }

        return true;

    });

    // 6. Count unfinished tasks
    const remainingTodos = todos.filter(
        (todo) => !todo.completed
    ).length;

    // 7. Clear completed tasks
    const clearCompleted = () => {

        setTodos(
            todos.filter((todo) => !todo.completed)
        );

    };

    // 8. Display application
    return (

        <div>

            <h1>My Todo List</h1>

            {/* Input field */}
            <input
                type="text"
                placeholder="Enter a task"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button onClick={addTodo}>
                Add
            </button>

            {/* Filter buttons */}
            <div>

                <button onClick={() => setFilter("All")}>
                    All
                </button>

                <button onClick={() => setFilter("Active")}>
                    Active
                </button>

                <button onClick={() => setFilter("Completed")}>
                    Completed
                </button>

            </div>

            {/* Todo list */}
            {todos.length === 0 ? (

                <p>No tasks yet. Add one above!</p>

            ) : (

                <ul>

                    {filteredTodos.map((todo) => (

                        <li key={todo.id}>

                            <span
                                onClick={() => toggleTodo(todo.id)}
                                style={{
                                    textDecoration: todo.completed
                                        ? "line-through"
                                        : "none",

                                    color: todo.completed
                                        ? "grey"
                                        : "black",

                                    cursor: "pointer"
                                }}
                            >
                                {todo.text}
                            </span>

                            <button
                                onClick={() => deleteTodo(todo.id)}
                            >
                                Delete
                            </button>

                        </li>

                    ))}

                </ul>

            )}

            {/* Remaining tasks */}
            <p>{remainingTodos} items remaining</p>

            {/* Clear completed */}
            <button onClick={clearCompleted}>
                Clear Completed
            </button>

        </div>

    );

}

export default TodoApp;


