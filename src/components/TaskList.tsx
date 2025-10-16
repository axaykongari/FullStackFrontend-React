import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchTasks, removeTask } from '../features/tasks/taskSlice';
import taskService from '../features/tasks/taskService';
import { io } from 'socket.io-client';
import { Link } from "react-router-dom";

const TaskList: React.FC = () => {
    const dispatch = useAppDispatch();
    const tasks = useAppSelector(s => s.tasks.tasks);
    const [status, setStatus] = useState('');
    const [dueDate, setDueDate] = useState('');

    useEffect(() => {
        dispatch(fetchTasks({ status, dueDate }));
        const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000');
        socket.on('taskUpdate', () => dispatch(fetchTasks({ status, dueDate })));
        return () => { socket.disconnect(); };
    }, [dispatch, status, dueDate]);

    const handleExport = async () => {
        const resp = await taskService.exportCSV();
        const url = window.URL.createObjectURL(new Blob([resp.data]));
        const a = document.createElement('a');
        a.href = url; a.download = 'tasks.csv'; a.click();
    };

    return (
        <div>
            <div className="flex gap-2 mb-4">
                <select value={status} onChange={e => setStatus(e.target.value)} className="border p-2 rounded">
                    <option value="">All status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>
                <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="border p-2 rounded" />
                <button onClick={() => dispatch(fetchTasks({ status, dueDate }))} className="bg-blue-600 text-white px-3 rounded">Filter</button>
                <button onClick={handleExport} className="ml-auto bg-gray-700 text-white px-3 rounded">Export CSV</button>
            </div>

            {tasks.map((t: any) => (
                <div key={t._id} className="border p-3 rounded mb-2">
                    <div className="flex justify-between">
                        <div>
                            <strong>{t.title}</strong>
                            <div className="text-sm">{t.description}</div>
                            <div className="text-xs text-gray-500">
                                {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : ""}
                            </div>
                        </div>
                        <div className="flex flex-col gap-1 items-end">
                            <span className="block text-sm">{t.status}</span>
                            <div className="flex gap-2">
                                <Link
                                    to={`/tasks/edit/${t._id}`}
                                    className="text-blue-600 hover:underline"
                                >
                                    Edit
                                </Link>
                                <button
                                    className="text-red-600"
                                    onClick={() => dispatch(removeTask(t._id))}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;
