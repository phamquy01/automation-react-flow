import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Plus,
  Folder,
  Settings2,
  ShoppingCart,
  Zap,
  User,
  Calendar,
  RefreshCw,
  Link2,
  Puzzle,
  Users,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  Crown,
} from 'lucide-react';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState('automation');
  const location = useLocation();

  const menuItems = [
    {
      icon: Plus,
      label: 'Tạo Hồ Sơ',
      path: '/create-profile',
      isActive: false,
    },
    {
      icon: Folder,
      label: 'Hồ Sơ',
      path: '/profiles',
      isActive: false,
    },
    {
      icon: Settings2,
      label: 'Quản lý proxy',
      path: '/proxy-management',
      isActive: false,
    },
    {
      icon: ShoppingCart,
      label: 'Cửa Hàng',
      path: '/store',
      isActive: false,
    },
    {
      icon: Zap,
      label: 'Tự Động Hóa',
      path: '/automation',
      isActive:
        location.pathname.startsWith('/automation') ||
        location.pathname === '/',
      hasSubmenu: true,
      isExpanded: expandedMenu === 'automation',
      submenu: [
        {
          label: 'Ứng Dụng',
          path: '/',
          isActive: location.pathname === '/',
        },
        {
          label: 'Lần Chạy',
          path: '/automation/runs',
          isActive: location.pathname === '/automation/runs',
        },
        {
          label: 'Nhiệm Vụ',
          path: '/automation/tasks',
          isActive: location.pathname === '/automation/tasks',
        },
      ],
    },
    {
      icon: User,
      label: 'Quản lý tài khoản',
      path: '/account-management',
      isActive: false,
    },
    {
      icon: Calendar,
      label: 'Lịch Trình',
      path: '/schedule',
      isActive: false,
    },
    {
      icon: RefreshCw,
      label: 'Đồng Bộ Hóa',
      path: '/synchronization',
      isActive: false,
    },
    {
      icon: Link2,
      label: 'Liên Kết',
      path: '/links',
      isActive: false,
    },
    {
      icon: Puzzle,
      label: 'Tiện Ích Mở Rộng',
      path: '/extensions',
      isActive: false,
    },
    {
      icon: Users,
      label: 'Thành Viên Nhóm',
      path: '/team-members',
      isActive: false,
    },
    {
      icon: CreditCard,
      label: 'Thanh Toán',
      path: '/payment',
      isActive: false,
    },
    {
      icon: Settings,
      label: 'Cài Đặt',
      path: '/settings',
      isActive: false,
    },
  ];

  const toggleMenu = menuKey => {
    setExpandedMenu(expandedMenu === menuKey ? null : menuKey);
  };

  return (
    <div
      className={`bg-gradient-to-b from-slate-50 to-white border-r border-slate-200 transition-all duration-300 ease-in-out h-screen flex flex-col shadow-sm ${isCollapsed ? 'w-20' : 'w-72'}`}
    >
      {/* Header */}
      <div className="p-5 border-b border-slate-200/80 relative">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 transition-transform hover:scale-105">
            <span className="text-white font-bold text-base">G</span>
          </div>
          {!isCollapsed && (
            <span className="font-bold text-xl text-slate-800 tracking-tight transition-opacity">
              Genlogin
            </span>
          )}
        </div>

        {/* Toggle Button - Position like in image */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 transition-all duration-200 shadow-sm z-10"
          aria-label={isCollapsed ? 'Mở rộng' : 'Thu gọn'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
          )}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-3 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <div key={index} className="relative">
              {item.hasSubmenu ? (
                <div>
                  <button
                    onClick={() => toggleMenu('automation')}
                    className={`w-full group flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      item.isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="mr-3 transition-colors duration-200">
                      <item.icon className="w-5 h-5" />
                    </span>
                    {!isCollapsed && (
                      <>
                        <span className="flex-1 text-left">{item.label}</span>
                        <svg
                          className={`w-4 h-4 transition-transform duration-300 ${item.isExpanded ? 'rotate-90' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </>
                    )}
                  </button>

                  {/* Submenu */}
                  {!isCollapsed && item.isExpanded && item.submenu && (
                    <div className="ml-8 mt-1 space-y-1 animate-in slide-in-from-top-1 duration-200">
                      {item.submenu.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={subItem.path}
                          className={`group flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                            subItem.isActive
                              ? 'bg-blue-600 text-white'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                          }`}
                        >
                          <span className="relative z-10">{subItem.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`group flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    item.isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="mr-3 transition-colors duration-200">
                    <item.icon className="w-5 h-5" />
                  </span>
                  {!isCollapsed && (
                    <span className="flex-1 relative z-10">{item.label}</span>
                  )}
                </Link>
              )}
            </div>
          ))}
        </div>
      </nav>

      
      {/* {!isCollapsed && (
        <div className="p-4 border-t border-slate-200/80 mt-auto">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 text-center border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] cursor-pointer group">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg flex items-center justify-center shadow-md group-hover:rotate-12 transition-transform duration-300">
                <Crown className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="text-sm font-semibold text-blue-700 mb-1">
              Free Plan
            </div>
            <div className="text-xs text-blue-600 mb-3">
              Nâng cấp để có thêm tính năng
            </div>
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95">
              Nâng cấp ngay
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Sidebar;
