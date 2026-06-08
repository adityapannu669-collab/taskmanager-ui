import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/tasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(response.data);

        } catch (error) {

            console.log(error);
        }
    };
    const createTask = async () => {

        try {

            const token = localStorage.getItem("token");

            await api.post(
                "/tasks",
                {
                    title,
                    description,
                    status: "PENDING"
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTitle("");
            setDescription("");

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };
    const deleteTask = async (id) => {

        try {

            const token = localStorage.getItem("token");

            await api.delete(`/tasks/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };
    const updateTask = async () => {

        try {

            const token = localStorage.getItem("token");

            await api.put(
                `/tasks/${editingId}`,
                {
                    title,
                    description,
                    status: "PENDING"
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTitle("");
            setDescription("");
            setEditingId(null);

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };


    return (
        <div>
            <button
                onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/";
                }}
            >
                Logout
            </button>
            <h1>Dashboard</h1>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <br /><br />

            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <br /><br />

            <button
                onClick={
                    editingId
                        ? updateTask
                        : createTask
                }
            >
                {editingId ? "Update Task" : "Create Task"}
            </button>

            <hr />

            <h2>Tasks</h2>

            {tasks.map(task => (
                <div key={task.id}>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>

                    <button
                        onClick={() => {
                            setTitle(task.title);
                            setDescription(task.description);
                            setEditingId(task.id);
                        }}
                    >
                        Edit
                    </button>

                    <button onClick={() => deleteTask(task.id)}>
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default Dashboard;

