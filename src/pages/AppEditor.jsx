import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import {
  ArrowLeft,
  Play,
  Settings,
  MoreHorizontal,
  RotateCcw,
  Grid3X3,
  Layout,
  Save,
  Search,
  Plus,
  MousePointer,
  Keyboard,
  Database,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  RotateCcw as GoBack,
  RefreshCw,
  X as CloseIcon,
  Target,
} from 'lucide-react';

// Initial nodes
const initialNodes = [
  {
    id: '1',
    type: 'default',
    position: { x: 400, y: 100 },
    data: { label: 'Start' },
    style: {
      background: '#4ade80',
      color: 'white',
      border: '1px solid #22c55e',
      borderRadius: '50%',
      width: 80,
      height: 80,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      fontWeight: 'bold',
    },
  },
  {
    id: '2',
    type: 'default',
    position: { x: 400, y: 250 },
    data: { label: 'Variables' },
    style: {
      background: '#f59e0b',
      color: 'white',
      border: '1px solid #d97706',
      borderRadius: '8px',
      width: 120,
      height: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: 'medium',
    },
  },
  {
    id: '3',
    type: 'default',
    position: { x: 400, y: 370 },
    data: { label: 'Context Menu' },
    style: {
      background: '#10b981',
      color: 'white',
      border: '1px solid #059669',
      borderRadius: '8px',
      width: 120,
      height: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: 'medium',
    },
  },
  {
    id: '4',
    type: 'default',
    position: { x: 300, y: 500 },
    data: { label: 'Win for link' },
    style: {
      background: '#3b82f6',
      color: 'white',
      border: '1px solid #2563eb',
      borderRadius: '8px',
      width: 100,
      height: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '11px',
      fontWeight: 'medium',
    },
  },
];

// Initial edges
const initialEdges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    type: 'smoothstep',
    style: { stroke: '#94a3b8', strokeWidth: 2 },
  },
  {
    id: 'e2-3',
    source: '2',
    target: '3',
    type: 'smoothstep',
    style: { stroke: '#94a3b8', strokeWidth: 2 },
  },
  {
    id: 'e3-4',
    source: '3',
    target: '4',
    type: 'smoothstep',
    style: { stroke: '#94a3b8', strokeWidth: 2 },
  },
];

const AppEditor = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [expandedSections, setExpandedSections] = useState(['navigation']);

  const onConnect = useCallback(
    params => setEdges(eds => addEdge(params, eds)),
    [setEdges]
  );

  const toggleSection = sectionId => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const navigationItems = [
    { icon: Plus, label: 'New tab', description: 'Mở tab mới' },
    { icon: Target, label: 'Activate tab', description: 'Kích hoạt tab' },
    { icon: ExternalLink, label: 'Open url', description: 'Mở URL' },
    { icon: CloseIcon, label: 'Close tab', description: 'Đóng tab' },
    { icon: GoBack, label: 'Go back', description: 'Quay lại' },
    { icon: RefreshCw, label: 'Reload page', description: 'Tải lại trang' },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span>Back to my app</span>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-semibold text-gray-900">App Editor</h1>
          </div>

          <div className="flex items-center space-x-3">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
              🌙
            </button>
            <div className="flex items-center space-x-2">
              <img
                className="w-8 h-8 rounded-full"
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="Profile"
              />
              <span className="text-sm text-gray-700">
                quynham0710200@gmail.com
              </span>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Editor Area */}
      <div className="flex flex-1">
        {/* Left Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          {/* App Info */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                📄 New App
              </button>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-gray-500">v1.0.0</div>
            <div className="flex items-center mt-2">
              <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              <span className="text-sm text-gray-600">Empty Chrome</span>
            </div>
          </div>

          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search (⌘+f)"
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Navigation Categories */}
          <div className="flex-1 p-2 overflow-y-auto">
            <div className="space-y-1">
              {/* Navigation Section */}
              <div>
                <button
                  onClick={() => toggleSection('navigation')}
                  className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md"
                >
                  <MousePointer className="w-4 h-4 mr-3 text-gray-500" />
                  <span className="flex-1 text-left">NAVIGATION</span>
                  {expandedSections.includes('navigation') ? (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  )}
                </button>

                {expandedSections.includes('navigation') && (
                  <div className="ml-6 mt-1 space-y-1">
                    {navigationItems.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md cursor-pointer group"
                        draggable
                        onDragStart={e => {
                          e.dataTransfer.setData(
                            'application/reactflow',
                            JSON.stringify({
                              type: 'navigation',
                              label: item.label,
                              icon: item.icon.name,
                            })
                          );
                        }}
                      >
                        <item.icon className="w-4 h-4 mr-3 text-gray-400" />
                        <span className="flex-1">{item.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Other Sections */}
              {[
                { icon: MousePointer, label: 'MOUSE', id: 'mouse' },
                { icon: Keyboard, label: 'KEYBOARD', id: 'keyboard' },
                { icon: Database, label: 'DATA', id: 'data' },
                { icon: Settings, label: 'OTHER', id: 'other' },
              ].map(section => (
                <button
                  key={section.id}
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md"
                >
                  <section.icon className="w-4 h-4 mr-3 text-gray-500" />
                  <span className="flex-1 text-left">{section.label}</span>
                  {expandedSections.includes(section.id) ? (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Icons */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex justify-center space-x-4">
              {[
                { icon: '👥', tooltip: 'Teams' },
                { icon: '📝', tooltip: 'Notes' },
                { icon: '💻', tooltip: 'Console' },
                { icon: '⚙️', tooltip: 'Settings' },
                { icon: '❓', tooltip: 'Help' },
              ].map((item, index) => (
                <button
                  key={index}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md"
                  title={item.tooltip}
                >
                  {item.icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* React Flow Editor */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            className="bg-gray-50"
          >
            <Controls className="!bottom-8 !left-8" />
            <MiniMap
              className="!bottom-8 !right-8 !w-32 !h-24"
              nodeColor={node => node.style?.background || '#e5e7eb'}
            />
            <Background variant="dots" gap={12} size={1} />

            {/* Top Toolbar */}
            <Panel
              position="top-center"
              className="flex items-center space-x-2 bg-white rounded-lg shadow-md px-4 py-2"
            >
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search node..."
                  className="pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>
              <div className="w-px h-6 bg-gray-300"></div>
              <button
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-md"
                title="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-md"
                title="Grid"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-md"
                title="Layout"
              >
                <Layout className="w-4 h-4" />
              </button>
            </Panel>

            {/* Right Toolbar */}
            <Panel position="top-right" className="flex flex-col space-y-2">
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2">
                <Play className="w-4 h-4" />
                <span>Run</span>
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2">
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
            </Panel>
          </ReactFlow>
        </div>
      </div>
    </div>
  );
};

export default AppEditor;
