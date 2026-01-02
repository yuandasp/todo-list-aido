const request = require("supertest");
const app = require("../app");

describe("POST /todos", () => {
  // Test 1: create todo
  it("should create a new todo with valid data", async () => {
    const newTodo = {
      title: "Test Todo",
      status: "pending",
    };

    const response = await request(app)
      .post("/todos")
      .send(newTodo)
      .expect(201)
      .expect("Content-Type", /json/);

    expect(response.body).toHaveProperty("success", true);
    expect(response.body).toHaveProperty(
      "message",
      "Todo item created successfully"
    );
    expect(response.body.data).toHaveProperty("id");
    expect(response.body.data).toHaveProperty("title", "Test Todo");
    expect(response.body.data).toHaveProperty("status", "pending");
  });

  // Test 2: Status case insensitive
  it("should accept status in uppercase and convert to lowercase", async () => {
    const newTodo = {
      title: "Test Todo Status Insensitive",
      status: "DONE",
    };

    const response = await request(app)
      .post("/todos")
      .send(newTodo)
      .expect(201);

    expect(response.body.data.status).toBe("done");
  });

  // Test 3: Title is missing
  it("should return 400 if title is missing", async () => {
    const invalidTodo = {
      status: "pending",
    };

    const response = await request(app)
      .post("/todos")
      .send(invalidTodo)
      .expect(400)
      .expect("Content-Type", /json/);

    expect(response.body).toHaveProperty("success", false);
    expect(response.body).toHaveProperty("message", "Title is required");
    expect(response.body).toHaveProperty("data", null);
  });

  // Test 4: Title is empty string
  it("should return 400 if title is empty string", async () => {
    const invalidTodo = {
      title: "",
      status: "pending",
    };

    const response = await request(app)
      .post("/todos")
      .send(invalidTodo)
      .expect(400);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Title is required");
  });

  // Test 5: Status is invalid
  it("should return 400 if status is invalid", async () => {
    const invalidTodo = {
      title: "Test Todo",
      status: "in-progress",
    };

    const response = await request(app)
      .post("/todos")
      .send(invalidTodo)
      .expect(400);

    expect(response.body).toHaveProperty("success", false);
    expect(response.body).toHaveProperty("message", "Status is invalid");
    expect(response.body).toHaveProperty("data", null);
  });

  // Test 6: Satus is missing
  it("should return 400 if status is missing", async () => {
    const invalidTodo = {
      title: "Test Todo",
    };

    const response = await request(app)
      .post("/todos")
      .send(invalidTodo)
      .expect(400);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Status is invalid");
  });
});
