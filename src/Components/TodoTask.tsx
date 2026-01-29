import React from 'react';
import { ITask } from '../Interfaces';

// Props define what data/functions a component receives from its parent
interface Props {
    task: ITask;   // Task data (must follow ITask interface)
    completeTask(taskNameToDelete: string): void; // Function passed from parent
}

// Functional component that receives props as arguments
const TodoTask = ({ task, completeTask }: Props) => {
    return (
        <div className="task">
            <div className="content">
                {/* Accessing values from props */}
                <span>{task.taskName}</span>
                <span>{task.deadline}</span>
            </div>

            <button onClick={() => completeTask(task.taskName)}>
                X
            </button>
        </div>
    );
};

export default TodoTask;
