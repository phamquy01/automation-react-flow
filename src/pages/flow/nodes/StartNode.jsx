import React from 'react';
import { Handle, Position } from 'reactflow';
import { useNodeModal } from '@/hooks/useNodeModal';

export default function StartNode({ data }) {
  const { openModal } = useNodeModal();

  return (
    <div
      onClick={() => openModal('start', data)}
      style={{
        position: 'relative',
        background: '#22c55e',
        color: 'white',
        borderRadius: '50%',
        width: 60,
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        fontSize: 10,
        boxShadow: '0 0 6px rgba(34,197,94,0.4)',
      }}
    >
      {data.label}
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: '#22c55e',
          border: '2px solid #fff',
          width: 8,
          height: 8,
          position: 'absolute',
          right: -4,
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      />
    </div>
  );
}
