import React from 'react';

const ChildComponent = ({ onClick, label = "Increase Count (Child-იდან)" }) => {
  console.log("🟢 Child Rendered!");

  return (
    <div style={{ border: '1px dashed #666', padding: '12px', marginTop: '12px', borderRadius: '6px' }}>
      <h4>Child Component (React.memo)</h4>
      <button onClick={onClick}>{label}</button>
    </div>
  );
};

export default React.memo(ChildComponent);