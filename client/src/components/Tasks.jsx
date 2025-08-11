import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Tasks = () => {
  const { user, token } = useAuth();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (!user || !token) return;
    axios
      .get("http://localhost:5000/api/tasks/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setTasks(res.data))
      .catch((err) => console.error(err));
  }, [user, token]);

  if (!user) {
    return <p>Please log in to view your tasks.</p>;
  }

  return (
    <div>
      <h2>{user.name} — Tasks</h2>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.title} — {t.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tasks;
