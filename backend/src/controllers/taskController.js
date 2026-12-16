import * as taskService from "../services/taskService.js";

export async function list(req, res) {
  res.json(await taskService.listTasks(req.query));
}

export async function get(req, res) {
  const result = await taskService.getTask(req.params.id);
  res.json(result);
}

export async function create(req, res) {
  const result = await taskService.createTask((req.body), req.userId);
  res.status(201).json(result);
}

export async function update(req, res) {
  const id = parseId(req.params.id);
 const result = await taskService.updateTask(id, req.body, req.userId);
  res.json(result);
}

export async function remove(req, res) {
  await taskService.deleteTask(req.params.id, req.userId);
  res.status(204).end();
}
