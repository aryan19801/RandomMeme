// Text.jsx
import React, { useState, useRef } from 'react';
import Draggable from 'react-draggable';

const Text = ({ id, initial = 'Double Click TO edit' }) => {
  const [editMode, setEditMode] = useState(false);
  const [val, setVal] = useState(initial);
  const nodeRef = useRef(null);

  const handleKeyDown = e => {
    if (e.key === 'Enter') setEditMode(false);
  };

  return (
    <Draggable nodeRef={nodeRef}>
      <div
        ref={nodeRef}
        style={{ position: 'absolute', cursor: editMode ? 'text' : 'move' }}
      >
        {editMode ? (
          <input
            autoFocus
            value={val}
            onChange={e => setVal(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <h3 onDoubleClick={() => setEditMode(true)}>{val}</h3>
        )}
      </div>
    </Draggable>
  );
};

export default Text;
