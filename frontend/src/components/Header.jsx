import { FileText } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo + Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2 text-red-500">
            <FileText className="w-10 h-10 text-blue-600" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-800">HealthCare Portal</h1>
            <p className="text-sm text-gray-500">Patient Document Management</p>
          </div>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            P
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-800">Username</span>
            <span className="text-xs text-gray-500">My Documents</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
