import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  Panel,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Button, Input, Collapse, Dropdown, Space, Typography } from 'antd';
import {
  ArrowLeftOutlined,
  PlayCircleOutlined,
  SettingOutlined,
  MoreOutlined,
  SearchOutlined,
  SaveOutlined,
  AppstoreOutlined,
  DownOutlined,
  BgColorsOutlined,
} from '@ant-design/icons';
import StartNode from '@/pages/flow/nodes/StartNode';
import DashboardLayout from '@/components/DashboardLayout';
import ContextMenuNode from '@/pages/flow/nodes/ContextMenuNode';
import VariablesNode from '@/pages/flow/nodes/VariablesNode';
import NodeModalProvider from '@/pages/flow/NodeModalProvider';
import { NavigationNode } from '@/pages/flow/modals/NavigationNode.jsx';

const { Search } = Input;
const { Text } = Typography;

const nodeTypes = {
  start: StartNode,
  variables: VariablesNode,
  contextMenu: ContextMenuNode,
  navigation: NavigationNode,
};

const initialNodes = [
  {
    id: '1',
    type: 'start',
    position: { x: 250, y: 50 },
    data: { label: 'Start' },
  },
  {
    id: '2',
    type: 'variables',
    position: { x: 250, y: 130 },
    data: { label: 'Variables' },
  },
  {
    id: '3',
    type: 'contextMenu',
    position: { x: 250, y: 180 },
    data: { label: 'Context Menu' },
  },
];

const browserOptions = [
  { value: 'empty-chrome', label: 'Empty Chrome', icon: '🌐' },
];

const navigationItems = [
  { label: 'New tab', type: 'navigation' },
  { label: 'Activate tab', type: 'navigation' },
  { label: 'Open url', type: 'navigation' },
  { label: 'Close tab', type: 'navigation' },
  { label: 'Go back', type: 'navigation' },
  { label: 'Reload page', type: 'navigation' },
];

const AppEditor = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [activeKeys, setActiveKeys] = useState(['1']);
  const [appName, setAppName] = useState('New App');
  const [isEditingName, setIsEditingName] = useState(false);
  const [selectedBrowser, setSelectedBrowser] = useState('empty-chrome');
  const reactFlowInstance = useReactFlow();

  const onDragStart = (event, item) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ type: item.type, label: item.label, icon: item.icon })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragOver = useCallback(event => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    event => {
      event.preventDefault();
      if (!reactFlowInstance) return;

      const data = JSON.parse(
        event.dataTransfer.getData('application/reactflow')
      );
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `node_${Date.now()}`,
        type: data.type,
        position,
        data: { label: data.label, icon: data.icon },
      };

      setNodes(nds => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const collapseItems = [
    {
      key: '1',
      label: (
        <Text strong style={{ fontSize: '11px', color: '#64748b' }}>
          NAVIGATION
        </Text>
      ),
      children: (
        <div className="space-y-2">
          {navigationItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center px-3 py-3 text-sm bg-white hover:bg-gray-50 rounded-lg cursor-move border border-gray-200 transition-all"
              draggable
              onDragStart={e => onDragStart(e, item)}
            >
              <span className="text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="h-screen flex flex-col bg-gray-50">
        <div className="flex flex-1">
          {/* Sidebar */}
          <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <Link to="/">
                <Button
                  type="text"
                  icon={<ArrowLeftOutlined />}
                  size="middle"
                  block
                >
                  Back to my app
                </Button>
              </Link>
            </div>

            <div className="p-4 border-b border-gray-200">
              {isEditingName ? (
                <Input
                  value={appName}
                  onChange={e => setAppName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  onPressEnter={() => setIsEditingName(false)}
                  autoFocus
                />
              ) : (
                <div className="flex items-center justify-between">
                  <Text
                    strong
                    style={{ fontSize: '18px', cursor: 'pointer' }}
                    onClick={() => setIsEditingName(true)}
                  >
                    {appName}
                  </Text>
                  <Button type="text" size="small" icon={<MoreOutlined />} />
                </div>
              )}
            </div>

            <div className="p-4 border-b border-gray-200">
              <Dropdown
                menu={{
                  items: browserOptions.map(opt => ({
                    key: opt.value,
                    label: (
                      <Space>
                        <span>{opt.icon}</span>
                        <span>{opt.label}</span>
                      </Space>
                    ),
                    onClick: () => setSelectedBrowser(opt.value),
                  })),
                }}
                trigger={['click']}
              >
                <Button block size="large">
                  <Space>
                    <span style={{ fontSize: '18px' }}>
                      {
                        browserOptions.find(
                          opt => opt.value === selectedBrowser
                        )?.icon
                      }
                    </span>
                    <span>
                      {
                        browserOptions.find(
                          opt => opt.value === selectedBrowser
                        )?.label
                      }
                    </span>
                  </Space>
                  <DownOutlined />
                </Button>
              </Dropdown>
            </div>

            <div className="p-4 border-b border-gray-200">
              <Search
                placeholder="Search (⌘+f)"
                size="large"
                prefix={<SearchOutlined />}
              />
            </div>

            <div className="flex-1 p-4 overflow-y-auto">
              <Collapse
                activeKey={activeKeys}
                onChange={setActiveKeys}
                ghost
                expandIconPosition="end"
                items={collapseItems}
              />
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 relative">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={params => setEdges(eds => addEdge(params, eds))}
              nodeTypes={nodeTypes}
              onDrop={onDrop}
              onDragOver={onDragOver}
              fitView
            >
              <Controls className="!bottom-20 !left-8" />
              <MiniMap className="!bottom-24 !right-20 !w-28 !h-20" />
              <Background variant="lines" gap={12} size={1} />

              <Panel
                position="top-center"
                className="bg-white rounded-lg shadow-md px-4 py-2"
              >
                <Space size="middle">
                  <Search
                    placeholder="Search node..."
                    style={{ width: 280 }}
                    size="middle"
                  />
                  <Button type="text" icon={<SettingOutlined />} />
                  <Button type="text" icon={<AppstoreOutlined />} />
                  <Button type="text" icon={<BgColorsOutlined />} />
                </Space>
              </Panel>

              <Panel position="top-right">
                <Space direction="vertical" size="small">
                  <Button
                    type="primary"
                    size="large"
                    icon={<PlayCircleOutlined />}
                    style={{ background: '#52c41a' }}
                  >
                    Run
                  </Button>
                  <Button type="primary" size="large" icon={<SaveOutlined />}>
                    Save
                  </Button>
                </Space>
              </Panel>
            </ReactFlow>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const AppEditorWithProvider = () => (
  <ReactFlowProvider>
    <NodeModalProvider>
      <AppEditor />
    </NodeModalProvider>
  </ReactFlowProvider>
);

export default AppEditorWithProvider;
