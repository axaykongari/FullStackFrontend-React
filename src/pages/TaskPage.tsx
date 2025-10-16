import React from "react";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";

const TaskPage: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Task Management</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
};

export default TaskPage;
