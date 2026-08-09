import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import TimeInModal from '../components/TimeInModal';
import TimeOutModal from '../components/TimeOutModal';
import { mockDriver, mockVehicle, mockStats } from '../data/mockData';
import { FiClock, FiCheckCircle, FiXCircle, FiCalendar, FiDollarSign } from 'react-icons/fi';

const Dashboard = () => {
  const [showTimeInModal, setShowTimeInModal] = useState(false);
  const [showTimeOutModal, setShowTimeOutModal] = useState(false);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const handleTimeIn = (image) => {
    console.log('Time in with image:', image);
    setIsClockedIn(true);
    setShowTimeInModal(false);
  };

  const handleTimeOut = () => {
    console.log('Time out');
    setIsClockedIn(false);
    setShowTimeOutModal(false);
  };

  const statCards = [
    {
      title: 'Total Attendance This Month',
      value: mockStats.totalAttendanceThisMonth,
      icon: FiCalendar,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Present Days',
      value: mockStats.presentDays,
      icon: FiCheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Absent Days',
      value: mockStats.absentDays,
      icon: FiXCircle,
      color: 'bg-red-500',
      textColor: 'text-red-600'
    },
    {
      title: 'Latest Payroll Status',
      value: mockStats.latestPayrollStatus,
      icon: FiDollarSign,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Navbar />

      <div className="ml-64 p-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 mb-6 shadow-lg text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {mockDriver.name}!</h1>
            <p className="text-primary-100 mb-4">Here's your fleet operations overview for today.</p>
            <div className="flex items-center space-x-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-64 h-full opacity-20">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop"
              alt="Fleet Vehicle"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <span className={stat.textColor + ' font-semibold text-2xl'}>
                    {stat.value}
                  </span>
                </div>
                <h3 className="text-gray-600 font-medium">{stat.title}</h3>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Assigned Vehicle Card */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Assigned Vehicle</h3>
            <div className="flex items-center space-x-4">
              <img
                src={mockVehicle.image}
                alt={mockVehicle.name}
                className="w-32 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{mockVehicle.name}</h4>
                <p className="text-gray-500 text-sm mb-2">{mockVehicle.type}</p>
                <div className="flex items-center space-x-2">
                  <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                    {mockVehicle.plateNumber}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Current Attendance Status Card */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Current Attendance Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${isClockedIn ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                  <span className="text-gray-600">Status</span>
                </div>
                <span className={`font-semibold ${isClockedIn ? 'text-green-600' : 'text-gray-500'}`}>
                  {isClockedIn ? 'Clocked In' : 'Not Clocked In'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FiClock className="text-gray-400" size={20} />
                  <span className="text-gray-600">Current Date</span>
                </div>
                <span className="font-medium text-gray-800">
                  {currentTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>

              <div className="pt-4 border-t border-gray-200">
                {!isClockedIn ? (
                  <button
                    onClick={() => setShowTimeInModal(true)}
                    className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <FiClock size={20} />
                    <span>Time In</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setShowTimeOutModal(true)}
                    className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <FiClock size={20} />
                    <span>Time Out</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <TimeInModal
        isOpen={showTimeInModal}
        onClose={() => setShowTimeInModal(false)}
        onSubmit={handleTimeIn}
      />
      <TimeOutModal
        isOpen={showTimeOutModal}
        onClose={() => setShowTimeOutModal(false)}
        onConfirm={handleTimeOut}
      />
    </div>
  );
};

export default Dashboard;