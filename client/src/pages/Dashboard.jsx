import { useState, useEffect } from "react";

function Dashboard() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
      });

  }, []);

  async function addTask() {

    const response = await fetch("http://localhost:5000/tasks", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        task
      })

    });

    const data = await response.text();

    console.log(data);

    window.location.reload();
  }


  
  async function deleteTask(id) {

  console.log(id);

  await fetch(`http://localhost:5000/tasks/${id}`, {

    method: "DELETE"

  });

  window.location.reload();

}
  return (

    <div className="dashboard-container">

      <h1>Dashboard</h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>

      {
        tasks.map((item) => (
          <div key={item.id}>

            <h3>{item.task}</h3>

           <button
  type="button"
  onClick={() => {
    console.log("clicked");
    deleteTask(item.id);
  }}
>
  Delete
</button>

          </div>
        ))
      }

    </div>

  )

}

export default Dashboard;