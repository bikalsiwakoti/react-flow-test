import { useState, useRef, useEffect, useMemo } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const VARIABLE_REGEX = /\{\{(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*)\}\}/g;

const MIN_WIDTH = 240;
const MAX_WIDTH = 400;
const MIN_HEIGHT = 110;
const MAX_HEIGHT = 300;
const HEADER_HEIGHT = 40;
const BODY_PADDING = 28;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text ?? '{{input}}');
  const [dimensions, setDimensions] = useState({ width: MIN_WIDTH, height: MIN_HEIGHT });
  const textareaRef = useRef(null);
  const measureRef = useRef(null);
  const updateNodeField = useStore((s) => s.updateNodeField);
  const updateNodeDimensions = useStore((s) => s.updateNodeDimensions);
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;

    ta.style.height = 'auto';
    const contentH = Math.min(MAX_HEIGHT - HEADER_HEIGHT - BODY_PADDING, Math.max(60, ta.scrollHeight));
    ta.style.height = `${contentH}px`;

    let width = MIN_WIDTH;
    if (measureRef.current) {
      const lines = (currText || ' ').split('\n');
      const longest = lines.reduce((a, b) => (a.length >= b.length ? a : b), ' ');
      measureRef.current.textContent = longest || ' ';
      width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, measureRef.current.offsetWidth + 50));
    }

    const height = Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, HEADER_HEIGHT + BODY_PADDING + contentH));
    setDimensions({ width, height });
    updateNodeDimensions(id, width, height);
  }, [currText, id, updateNodeDimensions]);

  const handleChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    updateNodeField(id, 'text', val);
  };

  const inputs = useMemo(() => {
    const matches = [...(currText || '').matchAll(VARIABLE_REGEX)];
    const seen = new Set();
    const vars = [];
    for (const m of matches) {
      const name = m[1].trim();
      if (name && !seen.has(name)) {
        seen.add(name);
        vars.push(name);
      }
    }
    return vars.map((name, i) => ({
      id: name,
      style: vars.length > 1 ? { top: `${((i + 1) / (vars.length + 1)) * 100}%` } : undefined,
    }));
  }, [currText]);

  useEffect(() => {
    updateNodeInternals(id);
  }, [id, inputs, updateNodeInternals]);

  return (
    <BaseNode
      id={id}
      label="Text"
      inputs={inputs}
      outputs={[{ id: 'output' }]}
      style={{
        width: dimensions.width,
        height: dimensions.height,
        minWidth: MIN_WIDTH,
        maxWidth: MAX_WIDTH,
        minHeight: MIN_HEIGHT,
        maxHeight: MAX_HEIGHT,
      }}
    >
      <div
        ref={measureRef}
        className="text-node__measure"
        aria-hidden
      />
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleChange}
          rows={3}
          placeholder="Enter text..."
          className="text-node__textarea"
        />
      </label>
    </BaseNode>
  );
};
