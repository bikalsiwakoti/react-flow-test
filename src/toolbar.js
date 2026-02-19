import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">Nodes</h2>
      <div className="sidebar__nodes">
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="math" label="Math" />
        <DraggableNode type="conditional" label="Conditional" />
        <DraggableNode type="transform" label="Transform" />
        <DraggableNode type="filter" label="Filter" />
        <DraggableNode type="merge" label="Merge" />
      </div>
    </aside>
  );
};
