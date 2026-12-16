
import * as taskService from "../services/taskService.js";
import * as userService from "../services/userService.js";

export async function list(req, res) {
  res.json(await userService.listUsers());
}

export async function listTasks(req, res) {
  const id = req.params.id;
  const result = await taskService.listUserTasks(id, req.query);
  res.json(result);
}

