import { useState } from 'react';
import { BaseNode } from './BaseNode';

const OPS = ['add', 'subtract', 'multiply', 'divide', 'mod'];

export const MathNode = ({ id }) => {
  const [op, setOp] = useState('add');

  return (
    <BaseNode
      id={id}
      label="Math"
      inputs={[
        { id: 'a', style: { top: '33%' } },
        { id: 'b', style: { top: '66%' } },
      ]}
      outputs={[{ id: 'result' }]}
    >
      <label>
        Op:
        <select value={op} onChange={(e) => setOp(e.target.value)}>
          {OPS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
    </BaseNode>
  );
};
