import { useState } from 'react';
import { BaseNode } from './BaseNode';

const TRANSFORMS = ['uppercase', 'lowercase', 'trim', 'reverse'];

export const TransformNode = ({ id }) => {
  const [transform, setTransform] = useState('uppercase');

  return (
    <BaseNode id={id} label="Transform" inputs={[{ id: 'data' }]} outputs={[{ id: 'out' }]}>
      <label>
        Type:
        <select value={transform} onChange={(e) => setTransform(e.target.value)}>
          {TRANSFORMS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>
    </BaseNode>
  );
};
