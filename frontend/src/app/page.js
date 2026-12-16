// import { useEffect } from "react";
"use client";
import { useState } from "react";
import TaskDetails from "./containers/TaskDetails";

export default function Home() {

  const { tasks, setTasks } = useState([]);

  // API FETCH CAN HAPPEN HERE SINCE THE APPLICATION IS A SIMPLE TASK MANAGEMENT APP AND DOES NOT REQUIRE AUTHENTICATION OR COMPLEX STATE MANAGEMENT.

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch("http://localhost:3001/api/tasks");
  //       const data = await response.json();
  //       console.log(data);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   }


  //   fetchData();
  // }, []);


  return (
    <div className="flex flex-col flex justify-center items-start w-full items-center justify-start min-h-screen py-2 text-center wi-[80%] mx-auto">
      <h1 className="items-center font-bold text-center text-lg">Task Manager</h1>
      
      <div className="w-[60%] mx-auto mt-10 flex items-center justify-between">
      <div className="w-full">
        <label htmlFor="text ml-4">Task details</label>
        <input className="border border-gray-300 rounded-md py-2 w-[70%] px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ml-8" type="text" id="text" name="text" />
      </div>

      <div className="">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">Add task</button>
      </div>
      </div>

      <div className="w-[60%] mx-auto mt-10 flex flex-col items-center justify-between gap-4">
        {tasks?.length === 0 ? (
          <p className="text-gray-500">No tasks available</p>
        ) : (
          <TaskDetails tasks={tasks} />
        )}

        {/* for UI test  */}
        {/* <TaskDetails tasks={[{ id: 1, title: "Task 1", description: "This is task 1" }, { id: 2, title: "Task 2", description: "This is task 2" }]} /> */}
      </div>
    </div>
  );
}
