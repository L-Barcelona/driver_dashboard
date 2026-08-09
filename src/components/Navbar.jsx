import { FiBell } from 'react-icons/fi';
import { mockDriver } from '../data/mockData';

const Navbar = () => {
  return (
    <div className="h-16 bg-white shadow-sm flex items-center justify-between px-6 ml-64">
      <div className="flex items-center space-x-4">
        <h2 className="text-xl font-semibold text-gray-800">Driver Dashboard</h2>
      </div>

      <div className="flex items-center space-x-6">
        <div className="relative">
          <button className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors">
            <FiBell size={24} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <img
            src={mockDriver.profilePicture}
            alt={mockDriver.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-medium text-gray-800">{mockDriver.name}</p>
            <p className="text-sm text-gray-500">{mockDriver.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;