

const TaskDetails = ({ tasks }) => {
    return (
        <div className="w-full flex flex-col items-center justify-center gap-4">
            <h1 className="text-2xl font-bold mb-4">Task details</h1>
            {tasks?.length === 0 ? (
                <p className="text-gray-500">No tasks available</p>
            ) : (
                tasks?.map((task) => (
                    <div className="p-6 border rounded border-gray-700 w-full" key={task.id}>
                        <h2 className="text-xl font-semibold">{task.title}</h2>
                        <p className="text-gray-600">{task.description}</p>
                    </div>
                ))
            )}
        </div>
    )
}

export default TaskDetails;