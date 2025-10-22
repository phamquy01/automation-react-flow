import React, { useState } from 'react';
import { PlayCircleOutlined } from '@ant-design/icons';
import { Checkbox } from 'antd';
import BaseNodeModal from './BaseModal.jsx';

export default function StartNodeModal({ data, onClose }) {
  const [emulateMouse, setEmulateMouse] = useState(data?.emulateMouse ?? true);

  return (
    <BaseNodeModal
      icon={<PlayCircleOutlined className="text-blue-500" />}
      title={data?.label}
      onClose={onClose}
    >
      <div className="space-y-2">
        <div>Emulate human-like mouse</div>
        <Checkbox
          checked={emulateMouse}
          onChange={e => setEmulateMouse(e.target.checked)}
        >
          Enable
        </Checkbox>
      </div>
    </BaseNodeModal>
  );
}
