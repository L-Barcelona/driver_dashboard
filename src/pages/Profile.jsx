import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { mockDriver, mockVehicle, mockStats } from '../data/mockData';
import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiCreditCard, 
  FiClock,
  FiStar,
  FiTrendingUp,
  FiCalendar,
  FiTruck
} from 'react-icons/fi';

const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Navbar />

      <div className="ml-64 p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Profile</h1>
          <p className="text-gray-500">Manage your driver information</p>
        </div>

        {/* Profile Header */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="flex items-center space-x-6">
            <img
              src={mockDriver.profilePicture}
              alt={mockDriver.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-primary-100"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">{mockDriver.name}</h2>
              <div className="flex items-center space-x-3 mb-2">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  {mockDriver.status}
                </span>
                <span className="text-gray-500 text-sm">{mockDriver.id}</span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <FiMail size={16} />
                  <span>{mockDriver.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Driver Information Card */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Driver Information</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <FiCreditCard className="text-gray-400" size={20} />
                  <span className="text-gray-600">Employee ID</span>
                </div>
                <span className="font-medium text-gray-800">{mockDriver.id}</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <FiCreditCard className="text-gray-400" size={20} />
                  <span className="text-gray-600">License Number</span>
                </div>
                <span className="font-medium text-gray-800">{mockDriver.licenseNumber}</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <FiCalendar className="text-gray-400" size={20} />
                  <span className="text-gray-600">License Expiry</span>
                </div>
                <span className="font-medium text-gray-800">{mockDriver.licenseExpiry}</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <FiTruck className="text-gray-400" size={20} />
                  <span className="text-gray-600">Vehicle Assigned</span>
                </div>
                <span className="font-medium text-gray-800">{mockVehicle.name}</span>
              </div>

              <div className="flex items-center justify-between py-3">
                <div className="flex items-center space-x-3">
                  <FiMapPin className="text-gray-400" size={20} />
                  <span className="text-gray-600">Department</span>
                </div>
                <span className="font-medium text-gray-800">{mockDriver.department}</span>
              </div>
            </div>
          </div>

          {/* Assigned Vehicle Card */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Assigned Vehicle</h3>
            <div className="space-y-4">
              <img
                src={mockVehicle.image}
                alt={mockVehicle.name}
                className="w-full h-40 object-cover rounded-lg"
              />
              
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Plate Number</span>
                  <span className="font-medium text-gray-800 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                    {mockVehicle.plateNumber}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Vehicle Type</span>
                  <span className="font-medium text-gray-800">{mockVehicle.type}</span>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600">Assigned Date</span>
                  <span className="font-medium text-gray-800">{mockVehicle.assignedDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <FiCalendar className="text-blue-600" size={24} />
                <span className="text-gray-600 text-sm">Attendance This Month</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{mockStats.attendanceThisMonth} days</p>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <FiClock className="text-green-600" size={24} />
                <span className="text-gray-600 text-sm">Total Hours This Month</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{mockStats.totalHoursThisMonth} hrs</p>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <FiStar className="text-yellow-600" size={24} />
                <span className="text-gray-600 text-sm">Average Rating</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{mockStats.averageRating} / 5</p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <FiTrendingUp className="text-purple-600" size={24} />
                <span className="text-gray-600 text-sm">On-Time Attendance</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{mockStats.onTimeAttendance}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;