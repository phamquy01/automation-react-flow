import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Input, Table, Tabs, Space, Tag, Dropdown } from 'antd';
import {
  PlusOutlined,
  DownloadOutlined,
  SearchOutlined,
  MoreOutlined,
  FolderOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import DashboardLayout from '../components/DashboardLayout';

const { Search } = Input;
const { TabPane } = Tabs;

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('1');
  const [apps, setApps] = useState([
    {
      id: 1,
      name: 'New App',
      status: '6 giờ trước',
      lastModified: new Date('2025-10-20T17:21:50'),
      createdAt: new Date('2025-10-20T17:21:50'),
      expiry: null,
      version: '1.0.0',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Format date time function
  const formatDateTime = date => {
    if (!date) return '-';
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${hours}:${minutes}:${seconds} ${day}/${month}/${year}`;
  };

  const handleCreateApp = () => {
    const now = new Date();
    const newApp = {
      id: apps.length + 1,
      name: `New App ${apps.length + 1}`,
      status: 'Mới tạo',
      lastModified: now,
      createdAt: now,
      expiry: null,
      version: '1.0.0',
    };
    setApps([...apps, newApp]);
  };

  const filteredApps = apps.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const menuItems = [
    {
      key: '1',
      label: 'Chỉnh sửa',
    },
    {
      key: '2',
      label: 'Xóa',
      danger: true,
    },
  ];

  const columns = [
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div>
          <div className="font-medium text-slate-900">{text}</div>
          <div className="text-xs text-slate-500">{record.status}</div>
        </div>
      ),
    },
    {
      title: 'Chỉnh Sửa Lúc',
      dataIndex: 'lastModified',
      key: 'lastModified',
      sorter: (a, b) => a.lastModified - b.lastModified,
      render: date => formatDateTime(date),
    },
    {
      title: 'Tạo Lúc',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: date => formatDateTime(date),
    },
    {
      title: 'Hết Hạn Lúc',
      dataIndex: 'expiry',
      key: 'expiry',
      render: date => (date ? formatDateTime(date) : '-'),
    },
    {
      title: 'Phiên Bản',
      dataIndex: 'version',
      key: 'version',
      render: version => <Tag color="default">{version}</Tag>,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Link to={`/app-editor/${record.id}`}>
            <Button type="primary" size="small">
              Mở
            </Button>
          </Link>
          <Dropdown menu={{ items: menuItems }} trigger={['click']}>
            <Button type="text" icon={<MoreOutlined />} size="small" />
          </Dropdown>
        </Space>
      ),
    },
  ];

  const tabItems = [
    {
      key: '1',
      label: (
        <span>
          <FolderOutlined /> Ứng Dụng Của Tôi
        </span>
      ),
    },
    {
      key: '2',
      label: (
        <span>
          <CheckCircleOutlined /> Đăng Ký
        </span>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header with Tabs and Actions */}
        <div className="flex items-center justify-between mb-6">
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
          />

          <Space>
            <Button icon={<DownloadOutlined />} size="large">
              Nhập Ứng Dụng
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateApp}
              size="large"
            >
              Tạo Ứng Dụng
            </Button>
          </Space>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <Search
            placeholder="Tìm Kiếm"
            allowClear
            size="large"
            style={{ maxWidth: 400 }}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            prefix={<SearchOutlined />}
          />
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={filteredApps}
          rowKey="id"
          pagination={{
            total: filteredApps.length,
            pageSize: 25,
            showTotal: total => `Tổng: ${total}`,
            showSizeChanger: true,
            pageSizeOptions: ['10', '25', '50', '100'],
          }}
        />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
