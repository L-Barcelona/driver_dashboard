import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { mockNotifications } from '../data/mockData';
import { 
  FiCheckCircle, 
  FiDollarSign, 
  FiXCircle, 
  FiTruck,
  FiBell
} from 'react-icons/fi';

const Notifications = () => {
  const getNotificationIcon = (iconName) => {
    const icons = {
      CheckCircle: FiCheckCircle,
      DollarSign: FiDollarSign,
      XCircle: FiXCircle,
      Truck: FiTruck,
      Bell: FiBell
    };
    const Icon = icons[iconName] || FiBell;
    return Icon;
  };

  const getNotificationColor = (type) => {
    const colors = {
      attendance_verified: 'bg-green-100 text-green-600',
      payroll_released: 'bg-blue-100 text-blue-600',
      attendance_rejected: 'bg-red-100 text-red-600',
      vehicle_updated: 'bg-purple-100 text-purple-600'
    };
    return colors[type] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Navbar />

      <div className="ml-64 p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Notifications</h1>
          <p className="text-gray-500">Stay updated with your fleet operations</p>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {mockNotifications.map((notification) => {
            const Icon = getNotificationIcon(notification.icon);
            const bgColor = getNotificationColor(notification.type);
            
            return (
              <div
                key={notification.id}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 ${bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon size={24} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">
                          {notification.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {notification.description}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                        {notification.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {mockNotifications.length === 0 && (
            <div className="bg-white rounded-xl p-12 shadow-sm text-center">
              <FiBell size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No notifications</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;