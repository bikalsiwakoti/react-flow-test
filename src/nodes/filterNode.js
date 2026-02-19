import { useState } from 'react';
import { BaseNode } from './BaseNode';

const FILTER_TYPES = ['non-empty', 'matches', 'length >'];

export const FilterNode = ({ id }) => {
  const [filterType, setFilterType] = useState('non-empty');
  const [pattern, setPattern] = useState('');

  return (
    <BaseNode id={id} label="Filter" inputs={[{ id: 'data' }]} outputs={[{ id: 'filtered' }]}>
      <label>
        By:
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          {FILTER_TYPES.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </label>
      {(filterType === 'matches' || filterType === 'length >') && (
        <label>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder={filterType === 'matches' ? 'regex' : 'min length'}
          />
        </label>
      )}
    </BaseNode>
  );
};
