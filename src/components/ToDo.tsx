
import { useState } from "react";
import "../App.css";

interface Todo {
    id: number;
    task: string;
}

function TodoApp() {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState<Todo[]>([]);

    function addTask() {
        if (task.trim() === "") {
            alert("Enter a task");
            return;
        }

        const newTodo = {
            id: Date.now(),
            task: task
        };

        setTodos([...todos, newTodo]);
        setTask("");
    }

    function deleteTask(id: number) {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    return (
        <div className="todo-container">
            <h2>Todo Application</h2>
            <div className="todo-input">
                <input
                    type="text"
                    value={task}
                    placeholder="Enter task"
                    onChange={e => setTask(e.target.value)}
                />
                <button onClick={addTask}>Add</button>
            </div>
            <h2>My Tasks</h2>
            {todos.length === 0 ? (
                <p>No tasks available</p>
            ) : (
                todos.map(todo => (
                    <div className="todo-item" key={todo.id}>
                        <span>{todo.task}</span>

                        <button onClick={() => deleteTask(todo.id)}>
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default TodoApp;
