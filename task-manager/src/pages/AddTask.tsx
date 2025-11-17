import React, { useState } from "react";
import { useAppDispatch } from "../utils/hooks";
import { addTask } from "../features/tasks/tasksThunks";
import { useNavigate } from "react-router-dom";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"pending" | "completed">("pending");
  const dispatch = useAppDispatch();
  const nav = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(addTask({ title, description, status }));
    nav("/dashboard");
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-gray-900 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-white mb-6">Add New Task</h2>

      <form onSubmit={submit} className="space-y-4">
        {/* Title */}
        <div className="flex flex-col">
          <label className="text-gray-300 mb-1 font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col">
          <label className="text-gray-300 mb-1 font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
            className="px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Status */}
        <div className="flex flex-col">
          <label className="text-gray-300 mb-1 font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-md transition"
        >
          Create Task
        </button>
      </form>
    </div>
  );
}
