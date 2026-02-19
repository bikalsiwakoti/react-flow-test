import { useState } from 'react';
import { BaseNode } from './BaseNode';

const STRATEGIES = ['concat', 'join', 'first'];

export const MergeNode = ({ id }) => {
  const [strategy, setStrategy] = useState('concat');
  const [separator, setSeparator] = useState(', ');

  return (
    <BaseNode
      id={id}
      label="Merge"
      inputs={[
        { id: 'a', style: { top: '25%' } },
        { id: 'b', style: { top: '50%' } },
        { id: 'c', style: { top: '75%' } },
      ]}
      outputs={[{ id: 'merged' }]}
    >
      <label>
        Strategy:
        <select value={strategy} onChange={(e) => setStrategy(e.target.value)}>
          {STRATEGIES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      {strategy === 'join' && (
        <label>
          Sep:
          <input
            type="text"
            value={separator}
            onChange={(e) => setSeparator(e.target.value)}
            style={{ width: 60 }}
          />
        </label>
      )}
    </BaseNode>
  );
};
