import express from "express";
import employees from "#db/employees";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employees/random", (req, res) => {
  if (employees.length === 0) {
    return res.status(404).send("No employees available.");
  }

  const randomIndex = Math.floor(Math.random() * employees.length);
  const randomEmployee = employees[randomIndex];

  res.json(randomEmployee);
});

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);

  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return res.sendStatus(404);
  }

  res.json(employee);
});

export default app;
