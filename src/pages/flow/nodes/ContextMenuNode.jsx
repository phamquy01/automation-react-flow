// src/pages/flow/nodes/ContextMenuNode.jsx
import React, { useContext } from 'react';
import { Handle, Position } from 'reactflow';
import 'reactflow/dist/style.css';
import { MenuOutlined } from '@ant-design/icons';
import { ModalContext } from '@/pages/flow/NodeModalProvider';

export default function ContextMenuNode({ data }) {
  const { openModal } = useContext(ModalContext);

  return (
    <div
      onClick={() => openModal('contextMenu', data)}
      style={{
        border: '1.5px solid #16a34a',
        borderRadius: 6,
        color: '#16a34a',
        background: 'white',
        padding: '8px 10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 500,
        fontSize: 12,
        boxShadow: '0 0 4px rgba(22,163,74,0.2)',
        cursor: 'pointer',
        minWidth: 110,
      }}
    >
      <MenuOutlined style={{ marginRight: 6, fontSize: 14 }} />
      <span style={{ userSelect: 'none' }}>{data.label}</span>
    </div>
  );
}
