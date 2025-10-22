import { useContext } from 'react';
import { ModalContext } from '@/pages/flow/NodeModalProvider';

export default function VariablesNode({ data }) {
  const { openModal } = useContext(ModalContext);

  return (
    <div
      onClick={() => openModal('variables', data)}
      style={{
        background: '#f59e0b',
        color: 'white',
        borderRadius: 6,
        padding: '8px 10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        fontSize: 8,
        boxShadow: '0 2px 6px rgba(245,158,11,0.3)',
        cursor: 'pointer',
      }}
    >
      <span style={{ marginRight: 4, fontSize: 10 }}>{'{x}'}</span> {data.label}
    </div>
  );
}
