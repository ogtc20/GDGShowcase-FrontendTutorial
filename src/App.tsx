import React, { FC, ChangeEvent, useState } from 'react';
import "./App.css";
import { ITask } from './Interfaces';
import TodoTask from './Components/TodoTask';


// FUNCTIONAL COMPONENT
// In React, a functional component is just a JavaScript/TypeScript function
// that returns JSX (HTML-like syntax).
// FC (FunctionComponent) is a TypeScript type that helps with typing props.
const App: FC = () => {

  // STATE
  // useState allows React to "remember" values between renders.
  // Each state has two parts:
  // 1. the current value
  // 2. a setter function to update that value
  const [task, setTask] = useState<string>("");
  const [deadline, setDeadline] = useState<number>(0);
  const [todoList, setTodoList] = useState<ITask[]>([]);

  // EVENT HANDLER
  // This function runs whenever the user types into an input field.
  // React gives us an event object that describes what happened.
  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    if (event.target.name === "task") {
      setTask(event.target.value);
    } else {
      setDeadline(Number(event.target.value));
    }
  };

  const addTask = (): void => {
    const newTask: ITask = {
      taskName: task,
      deadline: deadline
    };

    setTodoList([...todoList, newTask]);
    setTask("");
    setDeadline(0);
  };

  // PASSING FUNCTIONS AS PROPS
  // This function is passed to a child component (TodoTask)
  // so the child can tell the parent when a task should be removed.
  const completeTask = (taskNameToDelete: string): void => {
    setTodoList(
      todoList.filter((task) => {
        return task.taskName !== taskNameToDelete;
      })
    );
  };

  return (
    <div className="App">
      <div className="header">
        <div className="inputContainer">
          <input
            type="text"
            placeholder="Task..."
            name="task"
            value={task}
            onChange={handleChange}
          />
          <input
            type="number"
            placeholder="Deadline (in Days)."
            name="deadline"
            value={deadline}
            onChange={handleChange}
          />
        </div>
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="todoList">
        {todoList.map((task: ITask, key: number) => {
          return (
            <TodoTask
              key={key}
              task={task}
              completeTask={completeTask}
            />
          );
        })}
      </div>
    </div>
  );
};

export default App;