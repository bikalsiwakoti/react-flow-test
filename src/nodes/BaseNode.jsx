import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import './nodes.css';

export const BaseNode = ({
  id,
  data,
  type,
  label,
  inputs = [],
  outputs = [],
  children,
  style = {},
  className = '',
}) => {
  const deleteNode = useStore((s) => s.deleteNode);
  const containerClass = ['base-node', className].filter(Boolean).join(' ');

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteNode(id);
  };

  return (
    <div className={containerClass} style={Object.keys(style).length ? style : undefined}>
      {inputs.map((h) => (
        <div key={h.id} className="base-node__input-wrapper" style={h.style}>
          <Handle
            type="target"
            position={h.position ?? Position.Left}
            id={h.id}
          />
          {h.label && <span className="base-node__handle-label">{h.label}</span>}
        </div>
      ))}

      {label && <div className="base-node__header">{label}</div>}

      <button type="button" className="base-node__delete" onClick={handleDelete} aria-label="Delete node">
        ×
      </button>

      <div className="base-node__body">{children}</div>

      {outputs.map((h) => (
        <Handle
          key={h.id}
          type="source"
          position={h.position ?? Position.Right}
          id={`${id}-${h.id}`}
          style={h.style}
        />
      ))}
    </div>
  );
};
