import { title } from 'process';
import React from 'react';

const metrics = [
  {
    title: 'Total sales',
    value: '$25,000',
    change: '+5%',
    isPositive: true,
  },
  {
    title: 'Active users',
    value: '1,250',
    change: '-5%',
    isPositive: false,
  },
  {
    title: 'Website visits',
    value: '8,500',
    change: '+5%',
    isPositive: true,
  },
  {
    title: 'New sign-ups',
    value: '500',
    change: '+18%',
    isPositive: true,
  },
];
const Analytics = () => {
  return (
    <div className='min-h-screen bg-linear-to-br from-gray-50 to-blue-50 p-8'>
      <div className='max-w-7xl mx-auto bg-white rounded-lg shadow-xl p-8'>
        <h1 className='text-3xl font-bold text-gray-800 mb-8'>
          Analytics Dashboard
        </h1>
        {/* overview metrics section */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          {metrics.map((metric, index) => (
            <div
              key={index}
              className={`flex justify-between items-center bg-white rounded-lg shadow-md p-6 border-l-4 ${metric.isPositive ? 'border-green-500' : 'border-red-500'}`}
            >
              <div>
                <h3 className='text-xl font-semibold text-gray-700'>
                  {metric.title}
                </h3>
                <p className='text-lg text-gray-600 mt-2'>{metric.value}</p>
              </div>
              <div className='text-right'>
                <p
                  className={`text-sm mt-2 ${metric.isPositive ? 'text-green-500' : 'text-red-500'}`}
                >
                  {metric.change}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* chart section and graph section*/}
        <div className='mb-8'>
          <h2 className='text-xl font-semibold text-gray-700 mb-4'>
            Website Traffic
          </h2>
          <div className='bg-gray-100 text-gray-300 rounded-lg h-72  flex items-center justify-center'>
            Charts Placeholder
          </div>
        </div>

        {/* recent activities */}
        <div className='mb-8'>
          <h2 className='text-xl font-semibold text-gray-700 mb-4'>
            Recent Activities
          </h2>
          <ul className='space-y-4'>
            <li className='flex items-center justify-between bg-white rounded-lg shadow-md p-4'>
              <div>
                <h3 className='text-lg font-semibold text-gray-700'>
                  User Registration
                </h3>
                <p className='text-sm text-gray-500'>
                  New user signed up on 2026-02-16
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>+10 users</p>
              </div>
            </li>
            <li className='flex items-center justify-between bg-white rounded-lg shadow-md p-4'>
              <div>
                <h3 className='text-lg font-semibold text-gray-700'>
                  Sales Increase
                </h3>
                <p className='text-sm text-gray-500'>
                  Sales increased by 5% on 2026-02-15
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>+$15,000</p>
              </div>
            </li>
            <li className='flex items-center justify-between bg-white rounded-lg shadow-md p-4'>
              <div>
                <h3 className='text-lg font-semibold text-gray-700'>
                  Website Traffic Surge
                </h3>
                <p className='text-sm text-gray-500'>
                  Website visits increased by 8% on 2026-02-14
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>+200 visits</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
