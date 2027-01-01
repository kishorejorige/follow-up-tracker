import mongoose from 'mongoose';

interface ITask {
    title: string;
    completed: boolean;
    userId?: string;
    leadEmail?: string;
    dueDate?: Date;
}

const taskSchema = new mongoose.Schema<ITask>({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    userId: { type: String },
    leadEmail: { type: String },
    dueDate: { type: Date }
}, {
    timestamps: true
});

const Task = mongoose.model<ITask>('Task', taskSchema);
export default Task;