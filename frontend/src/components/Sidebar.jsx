import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Film, FolderOpen, Settings } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/dramas', icon: Film, label: 'Drama Management' },
    { path: '/categories', icon: FolderOpen, label: 'Categories' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <aside className="w-64 bg-[#0F0F0F] border-r border-[#1F1F1F] flex flex-col">
      <div className="p-6 border-b border-[#1F1F1F]">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">
            <span className="text-white">The</span>
            <span className="text-[#8B5CF6]">Micro</span>
            <span className="text-white text-sm">CMS</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              data-testid={`sidebar-${item.label.toLowerCase().replace(' ', '-')}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                isActive
                  ? 'bg-[#8B5CF6] text-white shadow-lg shadow-purple-500/30'
                  : 'text-gray-400 hover:bg-[#1A1A1A] hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;