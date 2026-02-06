import React, { useEffect, useState } from 'react'
import { API_URL } from './data/ApiPath'
import { useNavigate } from 'react-router-dom'


const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState([]);
  const [editTaskId, setEditTaskId] = useState(null);

    const navigate = useNavigate(); 
  


  const userId = localStorage.getItem("userId");
  
  const role = localStorage.getItem("role");

  const fetchTasks = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_URL}/task`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (response.ok) {
      setTasks(data); 
    } else {
      alert(data.error || "Failed to fetch tasks");
    }
  } catch (error) {
    console.error("Fetch tasks error", error);
  }
};

     

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/user/all-users`, { 
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        const data = await response.json();
        console.log("Users API response:",data)
        setUsers(data.users);
        

      } catch (error) {
        console.error("Fetch users error", error);
      }
    };

    if (role === "admin") {
      fetchUsers();
      fetchTasks();
  }
  }, [role]);

  const handleCreateTask = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_URL}/task/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        title,
        description,
        assignedTo
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Task created successfully");
      fetchTasks()

      setShowForm(false);
      setTitle("");
      setDescription("");
      setAssignedTo("");

      


    } else {
      alert(data.error || "Task create failed");
    }
  } catch (error) {
    console.error("Create task error", error);
  }
};

const handleDelete = async (taskId) => {
  const token = localStorage.getItem("token");

  if (!window.confirm("Are you sure you want to delete this task?")) return;

  try {
    const response = await fetch(`${API_URL}/task/${taskId}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (response.ok) {
      alert("Task deleted");
      fetchTasks(); // refresh
    } else {
      alert(data.error || "Delete failed");
    }
  } catch (error) {
    console.error("Delete error", error);
  }
};

const handleEdit = (task) => {
  setEditTaskId(task._id);
  setTitle(task.title);
  setDescription(task.description);
  setAssignedTo(task.assignedTo?._id);
  setShowForm(true);
};

const handleUpdateTask = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_URL}/task/${editTaskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        title,
        description,
        assignedTo
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Task updated successfully");

      setShowForm(false);
      setEditTaskId(null);
      setTitle("");
      setDescription("");
      setAssignedTo("");

      fetchTasks();
    } else {
      alert(data.error || "Update failed");
    }
  } catch (error) {
    console.error("Update error", error);
  }
};

const handleLogout = () => {
  localStorage.clear();  
  navigate("/")
};



  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Tasks DashBoard</h2>

      
        {role === "admin" && (
        <button onClick={() =>setShowForm(true)}>    
          Create Task
        </button>
      )}

        <button onClick={handleLogout} style={{ background: "red", color: "white" }}>    Logout  </button>

</div>


      {showForm && (
  <div>
    <h3>Create Task</h3>

    <input type="text"  placeholder="Title"    value={title}    onChange={(e) => setTitle(e.target.value)}   />    <br />

    <textarea     placeholder="Description"      value={description}      onChange={(e) => setDescription(e.target.value)}    />    <br />

    <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
      <option value="">Select User</option>
      {users.map(user => (
        <option key={user._id} value={user._id}>
          {user.name}
        </option>
      ))}
    </select> <br />

    <button onClick={editTaskId ? handleUpdateTask : handleCreateTask}>{editTaskId ? "Update Task" : "Create Task"}</button>
    <button onClick={() => setShowForm(false)}>Cancel</button>

  </div>
)}


      

      {tasks.length === 0 && <p>No tasks found</p>}

      {tasks.map(task => {

       

        const canEditOrDelete =
    role === "admin" || task.assignedTo === userId;

  return (
    <div key={task._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <p>Assigned To:{task.assignedTo?.name}</p>

      {canEditOrDelete && (
        <>
          <button onClick={() => handleEdit(task)}>Edit</button>
          <button onClick={() => handleDelete(task._id)}>Delete</button>
        </>
      )}
    </div>
  );

})}
      
    </div>
  )
}

export default Dashboard
