const express = require("express");

const app = express();

app.use(express.json());

// implementasi middleware logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

let data = [
  { id: 1, title: "Title 1", status: "done" },
  { id: 2, title: "Title 2", status: "pending" },
  { id: 3, title: "Title 3", status: "done" },
  { id: 4, title: "Title 4", status: "pending" },
];

// create todos
app.post("/todos", (req, res, next) => {
  try {
    const { title, status } = req.body;
    const statusOptions = ["done", "pending"];
    const lowerCaseStatus = status ? status.toLowerCase() : null;

    if (!title) {
      return res
        .status(400)
        .json({ success: false, data: null, message: "Title is required" });
    }

    if (!statusOptions.includes(lowerCaseStatus)) {
      return res
        .status(400)
        .json({ success: false, data: null, message: "Status is invalid" });
    }

    const newId = Math.max(...data.map((todo) => todo.id)) + 1;
    const newTodo = {
      id: newId,
      title,
      status: lowerCaseStatus,
    };

    data.push(newTodo);
    return res.status(201).json({
      success: true,
      data: newTodo,
      message: "Todo item created successfully",
    });
  } catch (error) {
    next(error);
  }
});

// get all todos with param status
app.get("/todos", (req, res, next) => {
  try {
    const { status } = req.query;
    const lowerCaseStatus = status ? status.toLowerCase() : null;

    if (lowerCaseStatus) {
      const filteredTodosByStatus = data.filter(
        (todo) => todo.status === lowerCaseStatus
      );

      return res.status(200).json({
        success: true,
        data: filteredTodosByStatus,
        message: "Todos fetched successfully",
      });
    }

    return res
      .status(200)
      .json({ success: true, data, message: "Todos fetched successfully" });
  } catch (error) {
    next(error);
  }
});

// update todo status by id
app.patch("/todos/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const statusOptions = ["done", "pending"];
    const lowerCaseStatus = status ? status.toLowerCase() : null;

    if (!statusOptions.includes(lowerCaseStatus)) {
      return res
        .status(400)
        .json({ success: false, data: null, message: "Status is invalid" });
    }

    const findTodoById = data.find((todo) => todo.id === Number(id));

    if (!findTodoById) {
      return res
        .status(404)
        .json({ success: false, data: null, message: "Todo item not found" });
    }

    findTodoById.status = lowerCaseStatus;

    return res.status(200).json({
      success: true,
      data: findTodoById,
      message: "Todo status updated successfully",
    });
  } catch (error) {
    next(error);
  }
});

// delete todo by id
app.delete("/todos/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const findTodoById = data.find((todo) => todo.id === Number(id));

    if (!findTodoById) {
      return res
        .status(404)
        .json({ success: false, data: null, message: "Todo item not found" });
    }

    const findIndex = data.findIndex((todo) => todo.id === Number(id));
    data.splice(findIndex, 1);

    return res.status(200).json({
      success: true,
      data: null,
      message: "Todo item deleted successfully",
    });
  } catch (error) {
    next(error);
  }
});

// global error handler
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    data: null,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
