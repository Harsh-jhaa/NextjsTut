import React from 'react';
import Link from 'next/link';

const Home = () => {
  return (
    <div className='min-h-screen bg-linear-to-br  from-blue-50 to-indigo-100  flex flex-col items-center p-6 justify-center'>
      <div className='text-cen'>
        <h1 className='text-5xl font-bold text-gray-800 mb-6'>
          Welcome to the Dashboard Page.
        </h1>
        <p className='text-lg text-gray-600 mb-'>
          Manage your tasks, track your projects and stay organised with our
          intuitive dashboard.
        </p>
      </div>
      <Link
        href='/dashboard'
        className='inline-flex items-center justify-center bg-blue-600 text-white px-8 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow hover:shadow-xl py-3 '
      >
        Go to Dashboard
      </Link>
    </div>
  );
};

export default Home;
