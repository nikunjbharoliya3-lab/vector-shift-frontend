// BaseNode.js
// Reusable base component for all pipeline nodes

import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  id,
  title,
  icon,
  children,
  inputs = [],
  outputs = [],
  className = '',
  style = {},
}) => {
  const calculateHandlePosition = (index, total) => {
    if (total === 1) return 50;
    return ((index + 1) / (total + 1)) * 100;
  };

  return (
    <div className={`base-node ${className}`} style={style}>
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`${id}-${input.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          className="node-handle input-handle"
          style={{ top: `${calculateHandlePosition(index, inputs.length)}%` }}
        />
      ))}

      {/* Header */}
      <div className="node-header">
        {icon && <span className="node-icon">{icon}</span>}
        <span className="node-title">{title}</span>
      </div>

      {/* Content */}
      <div className="node-content">
        {children}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-${output.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          className="node-handle output-handle"
          style={{ top: `${calculateHandlePosition(index, outputs.length)}%` }}
        />
      ))}
    </div>
  );
};
