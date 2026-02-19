import { useState } from 'react';
import { BaseNode } from './BaseNode';

const OPERATORS = ['equals', 'not equals', 'greater', 'less'];

export const ConditionalNode = ({ id }) => {
  const [operator, setOperator] = useState('equals');
  const [compareVal, setCompareVal] = useState('');

  return (
    <BaseNode
      id={id}
      label="Conditional"
      inputs={[{ id: 'condition' }]}
      outputs={[
        { id: 'true', style: { top: '33%' } },
        { id: 'false', style: { top: '66%' } },
      ]}
    >
      <label>
        Op:
        <select value={operator} onChange={(e) => setOperator(e.target.value)}>
          {OPERATORS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        Compare:
        <input
          type="text"
          value={compareVal}
          onChange={(e) => setCompareVal(e.target.value)}
          placeholder="value"
        />
      </label>
    </BaseNode>
  );
};
