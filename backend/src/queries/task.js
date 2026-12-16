import { pool } from '../db.js';

const SELECT_TASK = `
  SELECT t.TaskID AS id, t.Title AS title, t.Description AS description,
         t.Status AS status, t.Priority AS priority,
         t.AssignedTo AS "assignedTo", u.FullName AS "assignedToName",
         t.CreatedBy AS "createdBy", t.CreatedAt AS "createdAt", t.UpdatedAt AS "updatedAt"
  FROM Tasks t
  LEFT JOIN Users u ON u.UserID = t.AssignedTo`;

export async function findPage({ status, assignedTo, page, limit }) {
  // a null filter value means "no filter" so we convert undefined to null for the query
  const where = `
    WHERE ($1::varchar IS NULL OR t.Status = $1)
      AND ($2::int IS NULL OR t.AssignedTo = $2)`;

  const filters = [status ?? null, assignedTo ?? null];
  
  const [list, count] = await Promise.all([
    pool.query(
      `${SELECT_TASK} ${where} ORDER BY t.CreatedAt DESC, t.TaskID DESC LIMIT $3 OFFSET $4`,
      [...filters, limit, (page - 1) * limit],
    ),
    pool.query(`SELECT COUNT(*)::int AS total FROM Tasks t ${where}`, filters),
  ]);
  return { tasks: list.rows, total: count.rows[0].total };
}

export async function findById(id, db = pool) {
  const { rows } = await db.query(`${SELECT_TASK} WHERE t.TaskID = $1`, [id]);
  return rows[0];
}

export async function findByIdForUpdate(id, db) {
  const { rows } = await db.query(`${SELECT_TASK} WHERE t.TaskID = $1 FOR UPDATE OF t`, [id]);
  return rows[0];
}

export async function insert(task, createdBy) {
  const { rows } = await pool.query(
    `INSERT INTO Tasks (Title, Description, Status, Priority, AssignedTo, CreatedBy)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING TaskID AS id`,
    [task.title, task.description, task.status, task.priority, task.assignedTo, createdBy],
  );
  return rows[0].id;
}

export async function update(task, db) {
  await db.query(
    `UPDATE Tasks
     SET Title = $1, Description = $2, Status = $3, Priority = $4, AssignedTo = $5,
         UpdatedAt = CURRENT_TIMESTAMP
     WHERE TaskID = $6`,
    [task.title, task.description, task.status, task.priority, task.assignedTo, task.id],
  );
}

export async function insertAudit({ taskId, changedBy, oldStatus, newStatus }, db) {
  await db.query(
    'INSERT INTO TaskAudit (TaskID, ChangedBy, OldStatus, NewStatus) VALUES ($1, $2, $3, $4)',
    [taskId, changedBy, oldStatus, newStatus],
  );
}

export async function remove(id, db) {

  await db.query('DELETE FROM Tasks WHERE TaskID = $1', [id]);
}
