import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../utils/hooks';
import { fetchTasks, removeTask, editTask } from '../features/tasks/tasksThunks';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const dispatch = useAppDispatch();
    const { items, loading, error } = useAppSelector((s) => s.tasks);
    const nav = useNavigate();

    useEffect(() => {
        dispatch(fetchTasks());
    }, [dispatch]);

    const toggleStatus = (id: string, currentStatus: 'pending' | 'completed') => {
        const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
        dispatch(editTask({ id, data: { status: newStatus } }));
    };

    return (
        <div className="px-6 py-8 text-[#E6E6F0]">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold tracking-wide drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]">
                    Your Tasks
                </h2>

                <button
                    onClick={() => nav('/add-task')}
                    className="bg-[#5A8FFF] text-white px-4 py-2 rounded-lg shadow-[0_0_10px_rgba(90,143,255,0.6)] hover:bg-[#7aa2ff] transition"
                >
                    + Add Task
                </button>
            </div>

            {/* Loading / Error */}
            {loading && <p className="text-gray-300 text-sm">Loading tasks...</p>}
            {error && <p className="text-red-400 text-sm">{error}</p>}

            {/* Task Table */}
            <div className="mt-4 overflow-hidden rounded-xl border border-[#2d2d37] shadow-[0_0_25px_rgba(0,0,0,0.25)] bg-[#1B1B23]/60 backdrop-blur-md">
                <table className="w-full text-left">
                    <thead className="bg-[#262630] border-b border-[#353542]">
                        <tr>
                            <th className="py-3 px-4 text-gray-300">Title</th>
                            <th className="py-3 px-4 text-gray-300">Description</th>
                            <th className="py-3 px-4 text-gray-300">Status</th>
                            <th className="py-3 px-4 text-center text-gray-300">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map((t) => (
                            <tr
                                key={t.id} // t.id is MongoDB ObjectId
                                className="border-t border-[#2e2e38] hover:bg-[#2a2a36] transition"
                            >
                                {/* Title */}
                                <td className="py-3 px-4 font-medium text-[#f1f1ff]">{t.title}</td>

                                {/* Description snippet */}
                                <td className="py-3 px-4 text-gray-300">
                                    {t.description.length > 50 ? t.description.slice(0, 50) + '...' : t.description}
                                </td>

                                {/* Status Badge */}
                                <td className="py-3 px-4">
                                    <button
                                        onClick={() =>
                                            dispatch(editTask({ id: t.id, data: { status: t.status === 'pending' ? 'completed' : 'pending' } }))
                                        }
                                        className={`px-3 py-1 text-xs rounded-lg font-semibold transition ${t.status === 'pending'
                                                ? 'bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/40'
                                                : 'bg-green-500/20 text-green-300 hover:bg-green-500/40'
                                            }`}
                                    >
                                        {t.status.toUpperCase()}
                                    </button>
                                </td>

                                {/* Action Buttons */}
                                <td className="py-3 px-4">
                                    <div className="flex gap-3 justify-center">
                                        <button onClick={() => nav(`/tasks/${t.id}`)} className="text-blue-300 hover:text-blue-400 text-sm">
                                            View
                                        </button>

                                        <button onClick={() => nav(`/edit-task/${t.id}`)} className="text-yellow-300 hover:text-yellow-400 text-sm">
                                            Edit
                                        </button>

                                        <button onClick={() => dispatch(removeTask(t.id))} className="text-red-300 hover:text-red-400 text-sm">
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    );
}
