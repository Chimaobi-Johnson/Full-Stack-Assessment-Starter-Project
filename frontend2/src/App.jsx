import { useState } from "react";
import Layout from "./containers/layout.jsx";
// import ErrorMessage from "./components/ErrorMessage.jsx";
// import LoginForm from "./components/LoginForm.jsx";
// import Pagination from "./components/Pagination.jsx";
// import TaskForm from "./components/TaskForm.jsx";
// import TaskTable from "./components/TaskTable.jsx";
// import { useSession } from "./hooks/useSession.js";
// import { useTasks } from "./hooks/useTasks.js";

export default function App() {
  const { session, login, logout } = useSession();

  const list = useTasks({ token: session?.token, onUnauthorized: logout });

  const [updateError, setUpdateError] = useState("");

  async function handleStatusChange(task, status) {
    setUpdateError("");
    try {
      await list.updateStatus(task, status);
    } catch (err) {
      setUpdateError(err.message);
    }
  }

  // const fetchUser = () => {
    // render current user here
  // };

  // useEffect(() => {
  //   fetchUser();
  // }, []);

  return (
    <Layout user={session?.user} onLogout={logout}>
      {session ? (
        <TaskForm onCreate={list.createTask} />
      ) : (
        <LoginForm onLogin={login} />
      )}

      <label className="filter">
        Status
        <select
          value={list.status}
          onChange={(e) => list.filterBy(e.target.value)}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </label>

      <label classname="currentuser">{currentuser}</label>

      {/* <ErrorMessage message={updateError} />
      <ErrorMessage message={list.loadError} onRetry={list.reload} /> */}
      {list.tasks.length > 0 && (
        <>
          task lists
        </>
        // <TaskTable
        //   tasks={list.tasks}
        //   loading={list.loading}
        //   userId={session?.user.id}
        //   onStatusChange={handleStatusChange}
        // />
      )}
      {list.tasks.length === 0 && list.loading && <p role="status">Loading…</p>}
      {list.tasks.length === 0 && !list.loading && !list.loadError && (
        <p>No tasks</p>
      )}
      {/* <Pagination
        page={list.page}
        pageCount={list.pageCount}
        onChange={list.setPage}
      /> */}
    </Layout>
  );
}
