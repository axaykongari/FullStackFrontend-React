import React, { useState } from 'react';
import { useAppDispatch } from '../app/hooks';
import { addTask } from '../features/tasks/taskSlice';

const TaskForm: React.FC = () => {
    const dispatch = useAppDispatch();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [file, setFile] = useState<File | null>(null);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const fd = new FormData();
        fd.append('title', title);
        fd.append('description', description);
        if (dueDate) fd.append('dueDate', dueDate);
        if (file) fd.append('file', file);
        await dispatch(addTask(fd));
        setTitle(''); setDescription(''); setDueDate(''); setFile(null);
    };

    return (
        <form onSubmit={submit} className="mb-4">
            <input className="border p-2 w-full mb-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
            <textarea className="border p-2 w-full mb-2" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="border p-2 mb-2" />
            <input type="file" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} className="mb-2" />
            <button className="bg-green-600 text-white px-4 py-2 rounded">Add Task</button>
        </form>
    );
};

export default TaskForm;
