// An interface defines the "shape" of an object in TypeScript.
// Think of it as a contract that says:
// "Any task MUST have these properties with these types."
export interface ITask {
    taskName: string;   // Name/description of the task
    deadline: number;   // Deadline in days
}