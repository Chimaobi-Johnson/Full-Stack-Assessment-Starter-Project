import { withTransaction } from "../db.js";
import { HttpError } from "../middleware/errors.js";
import * as tasks from "../queries/task.js";
import * as users from "..//queries/users.js";

// Authorization rule only a task's creator or current assignee may change or delete it.
function assertCanModify(task, userId) {
  if (!task) throw new HttpError(404, "Task not found");
  if (task.createdBy !== userId && task.assignedTo !== userId) {
    throw new HttpError(
      403,
      "You can only modify tasks you created or are assigned to",
    );
  }
}

// check whether user its been assigned exists.
async function assertAssigneeExists(assignedTo, db) {
  if (assignedTo != null && !(await users.exists(assignedTo, db))) {
    throw new HttpError(400, "assignedTo does not match an existing user");
  }
}

export async function listTasks({ status, assignedTo, page, limit }) {
  const { tasks: data, total } = await tasks.findPage({
    status,
    assignedTo,
    page,
    limit,
  });
  return { data, pagination: { page, limit, total } };
}

export async function listUserTasks(userId, query) {
  if (!(await users.exists(userId))) throw new HttpError(404, "User not found");
  return listTasks({ ...query, assignedTo: userId });
}

export async function getTask(id) {
  const task = await tasks.findById(id);
  if (!task) throw new HttpError(404, "Task not found");
  return task;
}

export async function createTask(fields, userId) {
  await assertAssigneeExists(fields.assignedTo);
  return tasks.findById(await tasks.insert(fields, userId));
}

// The task update and its audit row will share one transaction

export function updateTask(id, changes, userId) {

  return withTransaction(async (db) => {
    const current = await tasks.findByIdForUpdate(id, db);
    assertCanModify(current, userId);
    await assertAssigneeExists(changes.assignedTo, db);

    const next = { ...current, ...changes };

    await tasks.update(next, db);

    if (next.status !== current.status) {

      await tasks.insertAudit(
        {
          taskId: id,
          changedBy: userId,
          oldStatus: current.status,
          newStatus: next.status,
        },
        db,
      );
    }
    return tasks.findById(id, db);
  });
}

export function deleteTask(id, userId) {
  return withTransaction(async (db) => {

    const result = await tasks.findByIdForUpdate(id, db);
    assertCanModify(result, userId);
    
    await tasks.remove(id, db);
  });
}
