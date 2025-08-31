import React from "react";

function LoadingSpinner({ small = false }) {
  return (
    <div className={`loading-spinner-container ${small ? 'small' : ''}`}>
      <div className="loading-spinner"></div>
      {!small && <p>Loading...</p>}
    </div>
  );
}

export default LoadingSpinner;