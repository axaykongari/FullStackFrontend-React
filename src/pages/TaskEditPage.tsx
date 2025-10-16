import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-toastify";

const TaskEditPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", dueDate: "", status: "Pending" });

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/tasks/${id}`);
        setForm({
          title: res.data.title,
          description: res.data.description,
          dueDate: res.data.dueDate?.split("T")[0] || "",
          status: res.data.status,
        });
      } catch {
        toast.error("Failed to load task");
      }
    })();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.patch(`/tasks/${id}`, form);
      toast.success("Task updated successfully");
      navigate("/tasks");
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Edit Task</h2>
      <input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        className="border p-2 w-full mb-2"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
        type="date"
        className="border p-2 w-full mb-2"
        value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
      />
      <select
        className="border p-2 w-full mb-4"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Update Task</button>
    </form>
  );
};

export default TaskEditPage;
