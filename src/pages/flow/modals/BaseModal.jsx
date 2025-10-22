import React from 'react';
import { Modal, Tabs, Input, Radio } from 'antd';
import { CloseOutlined } from '@ant-design/icons';

export default function BaseNodeModal({
  icon,
  title,
  children,
  onClose,
  open = true,
}) {
  const [settings, setSettings] = React.useState({
    url: '',
    waitTime: 0,
    waitFor: 'networkidle2',
  });

  return (
    <Modal
      open={open}
      footer={null}
      closable={false}
      centered
      width={720}
      styles={{
        content: { borderRadius: 12, padding: 0, overflow: 'hidden' },
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-3 bg-white">
        <div className="flex items-center gap-2 text-lg font-semibold">
          {icon}
          <span>{title}</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-md transition"
        >
          <CloseOutlined />
        </button>
      </div>

      {/* Body */}
      <div className="bg-gray-50 p-4">
        <Tabs
          defaultActiveKey="options"
          items={[
            {
              key: 'options',
              label: 'Options',
              children: <div className="p-2">{children}</div>,
            },
            {
              key: 'settings',
              label: 'Settings',
              children: (
                <div className="space-y-5 p-2">
                  {/* URL */}
                  <div>
                    <label className="block mb-1 text-sm font-medium text-gray-600">
                      Url
                    </label>
                    <div className="flex items-center gap-2">
                      <Input
                        value={settings.url}
                        placeholder="https://genlogin.com"
                        onChange={e =>
                          setSettings({ ...settings, url: e.target.value })
                        }
                      />
                      <button className="bg-orange-400 text-white px-2 py-1 rounded">
                        {`{x}`}
                      </button>
                    </div>
                  </div>

                  {/* Wait time */}
                  <div>
                    <label className="block mb-1 text-sm font-medium text-gray-600">
                      Wait time (milliseconds) – Default is wait until page
                      loaded
                    </label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="text"
                        value={settings.waitTime}
                        onChange={e =>
                          setSettings({
                            ...settings,
                            waitTime: Number(e.target.value),
                          })
                        }
                      />
                      <button className="bg-orange-400 text-white px-2 py-1 rounded">
                        {`{x}`}
                      </button>
                    </div>
                  </div>

                  {/* Wait for navigation */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-600">
                      Wait for navigation
                    </label>
                    <Radio.Group
                      value={settings.waitFor}
                      onChange={e =>
                        setSettings({ ...settings, waitFor: e.target.value })
                      }
                    >
                      <div className="flex flex-wrap gap-6">
                        <Radio value="load">Load</Radio>
                        <Radio value="domcontentloaded">DOMcontentloaded</Radio>
                        <Radio value="networkidle0">Networkidle0</Radio>
                        <Radio value="networkidle2">Networkidle2</Radio>
                      </div>
                    </Radio.Group>
                  </div>
                </div>
              ),
            },
            {
              key: 'note',
              label: 'Note',
              children: (
                <div className="p-2 text-gray-600 text-sm">
                  <p>Notes for this node...</p>
                </div>
              ),
            },
          ]}
        />
      </div>
    </Modal>
  );
}
