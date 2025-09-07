import {Outlet} from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="flex">
      <main className="flex-1 p-6 bg-gray-100 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
