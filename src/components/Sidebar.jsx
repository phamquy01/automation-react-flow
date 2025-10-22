import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Layout, Button } from 'antd';
import {
  PlusOutlined,
  FolderOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
  ThunderboltOutlined,
  UserOutlined,
  CalendarOutlined,
  SyncOutlined,
  LinkOutlined,
  AppstoreOutlined,
  TeamOutlined,
  CreditCardOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  CrownOutlined,
} from '@ant-design/icons';

const { Sider } = Layout;

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    {
      key: '/create-profile',
      icon: <PlusOutlined />,
      label: <Link to="/create-profile">Tạo Hồ Sơ</Link>,
    },
    {
      key: '/profiles',
      icon: <FolderOutlined />,
      label: <Link to="/profiles">Hồ Sơ</Link>,
    },
    {
      key: '/proxy-management',
      icon: <SettingOutlined />,
      label: <Link to="/proxy-management">Quản lý proxy</Link>,
    },
    {
      key: '/store',
      icon: <ShoppingCartOutlined />,
      label: <Link to="/store">Cửa Hàng</Link>,
    },
    {
      key: '/automation',
      icon: <ThunderboltOutlined />,
      label: 'Tự Động Hóa',
      children: [
        {
          key: '/',
          label: <Link to="/">Ứng Dụng</Link>,
        },
        {
          key: '/automation/runs',
          label: <Link to="/automation/runs">Lần Chạy</Link>,
        },
        {
          key: '/automation/tasks',
          label: <Link to="/automation/tasks">Nhiệm Vụ</Link>,
        },
      ],
    },
    {
      key: '/account-management',
      icon: <UserOutlined />,
      label: <Link to="/account-management">Quản lý tài khoản</Link>,
    },
    {
      key: '/schedule',
      icon: <CalendarOutlined />,
      label: <Link to="/schedule">Lịch Trình</Link>,
    },
    {
      key: '/synchronization',
      icon: <SyncOutlined />,
      label: <Link to="/synchronization">Đồng Bộ Hóa</Link>,
    },
    {
      key: '/links',
      icon: <LinkOutlined />,
      label: <Link to="/links">Liên Kết</Link>,
    },
    {
      key: '/extensions',
      icon: <AppstoreOutlined />,
      label: <Link to="/extensions">Tiện Ích Mở Rộng</Link>,
    },
    {
      key: '/team-members',
      icon: <TeamOutlined />,
      label: <Link to="/team-members">Thành Viên Nhóm</Link>,
    },
    {
      key: '/payment',
      icon: <CreditCardOutlined />,
      label: <Link to="/payment">Thanh Toán</Link>,
    },
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: <Link to="/settings">Cài Đặt</Link>,
    },
  ];

  // Determine selected keys and open keys based on current path
  const getSelectedKeys = () => {
    return [location.pathname];
  };

  const getOpenKeys = () => {
    if (
      location.pathname.startsWith('/automation') ||
      location.pathname === '/'
    ) {
      return ['/automation'];
    }
    return [];
  };

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      width={280}
      collapsedWidth={80}
      trigger={null}
      style={{
        background: 'linear-gradient(to bottom, #f8fafc, #ffffff)',
        borderRight: '1px solid #e2e8f0',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px',
          borderBottom: '1px solid #e2e8f0',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #1890ff, #096dd9)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(24, 144, 255, 0.3)',
            }}
          >
            <span
              style={{
                color: 'white',
                fontWeight: 'bold',
                fontSize: '16px',
              }}
            >
              G
            </span>
          </div>
          {!collapsed && (
            <span
              style={{
                fontWeight: 'bold',
                fontSize: '20px',
                color: '#1e293b',
              }}
            >
              Genlogin
            </span>
          )}
        </div>

        {/* Toggle Button */}
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{
            position: 'absolute',
            right: '-12px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'white',
            border: '1px solid #e2e8f0',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            zIndex: 10,
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        />
      </div>

      {/* Menu */}
      <Menu
        mode="inline"
        selectedKeys={getSelectedKeys()}
        defaultOpenKeys={getOpenKeys()}
        items={menuItems}
        style={{
          background: 'transparent',
          border: 'none',
          padding: '12px',
        }}
      />

      {/* Footer - Upgrade Card */}
      {/* {!collapsed && (
        <div
          style={{
            padding: '16px',
            borderTop: '1px solid #e2e8f0',
            marginTop: 'auto',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center',
              border: '1px solid #bfdbfe',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow =
                '0 4px 12px rgba(59, 130, 246, 0.15)';
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <div
              style={{
                marginBottom: '8px',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(251, 191, 36, 0.4)',
                }}
              >
                <CrownOutlined style={{ color: 'white', fontSize: '16px' }} />
              </div>
            </div>
            <div
              style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#1d4ed8',
                marginBottom: '4px',
              }}
            >
              Free Plan
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#2563eb',
                marginBottom: '12px',
              }}
            >
              Nâng cấp để có thêm tính năng
            </div>
            <Button
              type="primary"
              block
              style={{
                background: 'linear-gradient(135deg, #1890ff, #096dd9)',
                border: 'none',
                fontWeight: '500',
                height: '36px',
              }}
            >
              Nâng cấp ngay
            </Button>
          </div>
        </div>
      )} */}
    </Sider>
  );
};

export default Sidebar;
