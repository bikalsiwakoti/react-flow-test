export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragEnd = (event) => {
    event.target.style.cursor = 'grab';
  };

  return (
    <div
      className="draggable-node"
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={onDragEnd}
      draggable
    >
      {label}
    </div>
  );
};
  