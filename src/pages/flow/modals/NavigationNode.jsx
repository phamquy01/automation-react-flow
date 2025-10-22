import { Handle, Position } from 'reactflow';
import 'reactflow/dist/style.css';
import { MenuOutlined } from '@ant-design/icons';

export const NavigationNode = ({ data, selected }) => {
  return (
    <div className="relative">
      <Handle
        type="target"
        position={Position.Left}
        style={{
          width: 10,
          height: 10,
          background: '#10b981',
          border: '2px solid white',
        }}
      />

      <Handle
        type="source"
        position={Position.Right}
        id="right-green"
        style={{
          width: 10,
          height: 10,
          background: '#10b981',
          border: '2px solid white',
          top: '35%',
        }}
      />

      <Handle
        type="source"
        position={Position.Right}
        id="right-red"
        style={{
          width: 10,
          height: 10,
          background: '#ef4444',
          border: '2px solid white',
          top: '65%',
        }}
      />

      {/* Thân node */}
      <div
        className={`bg-[#5ba3d6] text-white rounded-md px-3 py-2 flex items-center justify-center gap-2 text-xs font-semibold shadow-md transition-all duration-150 `}
        style={{
          minWidth: 110,
          maxWidth: 130,
          height: 40,
        }}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
        <span className="truncate">{data.label}</span>
      </div>

      {selected && (
        <>
          <div className="absolute -top-8 left-0 flex gap-1">
            <button className="w-6 h-6 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50">
              <svg
                className="w-3.5 h-3.5 text-red-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
              </svg>
            </button>
            <button className="w-6 h-6 bg-white rounded shadow flex items-center justify-center hover:bg-gray-50">
              <svg
                className="w-4 h-4 text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <div className="absolute -top-8 right-0">
            <div className="w-8 h-4 bg-blue-500 rounded-full shadow relative cursor-pointer">
              <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full" />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
