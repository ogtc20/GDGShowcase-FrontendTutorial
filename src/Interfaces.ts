// An interface defines the "shape" of an object in TypeScript.
export interface ITask {
    id: number;          // Unique identifier for React keys
    taskName: string;    // Name/description of the task
    deadline: number;    // Deadline in number of days
}
