import React from 'react';

const tasks = [
  {
    id: 1,
    title: 'Finish project proposal',
    description: 'Complete and submit the project proposal document',
    status: 'pending',
    dueDate: '2026-02-01',
  },
  {
    id: 2,
    title: 'Team meeting',
    description: 'Weekly sync-up meeting with the team',
    status: 'completed',
    dueDate: '2026-01-20',
  },
  {
    id: 3,
    title: 'Code review',
    description: 'Review pull requests from team members',
    status: 'in-progress',
    dueDate: '2026-01-30',
  },
  {
    id: 4,
    title: 'Update documentation',
    description: 'Update API documentation with latest changes',
    status: 'pending',
    dueDate: '2026-02-05',
  },
  {
    id: 5,
    title: 'Fix login bug',
    description: 'Resolve authentication issue on login page',
    status: 'in-progress',
    dueDate: '2026-01-28',
  },
  {
    id: 6,
    title: 'Design review',
    description: 'Review UI designs with the design team',
    status: 'completed',
    dueDate: '2026-01-18',
  },
  {
    id: 7,
    title: 'Write unit tests',
    description: 'Add unit tests for new features',
    status: 'pending',
    dueDate: '2026-02-03',
  },
  {
    id: 8,
    title: 'Deploy to staging',
    description: 'Deploy the latest build to the staging environment',
    status: 'pending',
    dueDate: '2026-01-29',
  },
  {
    id: 9,
    title: 'Client feedback',
    description: 'Review and address feedback from the client',
    status: 'in-progress',
    dueDate: '2026-02-02',
  },
  {
    id: 10,
    title: 'Prepare presentation',
    description: 'Create slides for the upcoming presentation',
    status: 'pending',
    dueDate: '2026-02-06',
  },
];

const Tasks = () => {
  return (
    <div className='min-h-screen bg-linear-to-br from-gray-50 to-blue-50 p-8'>
      <div className='max-w-7xl mx-auto bg-white rounded-lg shadow-sm p-8'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>Tasks</h1>
        {/* tasks list */}
        <section className='space-y-6'>
          {tasks.map((task) => (
            <div
              className='flex items-center justify-between bg-white rounded-lg shadow-md p-6 border-l-4'
              key={task.id}
              style={{
                borderColor:
                  task.status === 'completed'
                    ? 'green'
                    : task.status === 'in-progress'
                      ? 'yellow'
                      : 'red',
              }}
            >
              <div className='flex flex-col'>
                <h2 className='text-xl font-semibold text-gray-800'>
                  {task.title}
                </h2>
                <p className='text-gray-600 mt-2 text-sm'>{task.description}</p>
                <p className='text-sm text-gray-600 mt-2'>
                  Due Date: {task.dueDate}
                </p>
              </div>
              <section className='flex space-x-3'>
                <span
                  className={`px-4 py-3 text-center text-sm rounded-full ${task.status === 'completed' ? 'bg-green-100 text-green-600' : task.status === 'in-progress' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}
                >
                  {task.status}
                </span>
                {/* buttons */}
                <button className='bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors '>
                  Edit
                </button>
                {task.status !== 'completed' && (
                  <button className='px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors'>
                    Mark as Completed
                  </button>
                )}
                <button className='bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors '>
                  Delete
                </button>
              </section>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Tasks;
