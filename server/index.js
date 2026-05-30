  import express from "express";
  import cors from "cors";
  import pg from 'pg';

  const app = express();

  const db=new pg.Client({
    user:"postgres",
    host:"localhost",
    database:"studentapp",
    password:"Saranya@23",
    port:5432
  })

  db.connect();

  app.use(cors());
  app.use(express.json());

  app.get("/",(req,res)=>{
    res.send("backend is running")
  });

  app.post("/register", async (req, res) => {

    const { username, password } = req.body;

  await db.query(
    "INSERT INTO users(username, password) VALUES($1, $2)",
    [username, password]
  );

    res.send("Data Stored Successfully");

  });

  app.post("/login",  async (req, res) => {
    const { username,password} = req.body;
    
    const result = await db.query(
      "SELECT * FROM users WHERE username=$1 AND password=$2",
      [username, password]
    );
    if (result.rows.length > 0) {
      res.send("Login Successful");
    } else {
      res.status(401).send("Invalid Credentials");
    }
  });

  app.post("/tasks", async (req, res) => {

  const { task } = req.body;

  await db.query(
    "INSERT INTO tasks(task) VALUES($1)",
    [task]
  );

  res.send("Task Added");

});

app.get("/tasks", async (req, res) => {

  const result = await db.query(
    "SELECT * FROM tasks"
  );

  res.json(result.rows);

});

 app.delete("/tasks/:id", async (req, res) => {

  const { id } = req.params;

  await db.query(
    "DELETE FROM tasks WHERE id=$1",
    [id]
  );

  res.send("Task Deleted");

});
  app.listen(5000, () => {
    console.log("Server Started");
  });