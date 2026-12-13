// src/components/LoadingSpinner.jsx
function LoadingSpinner() {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p>Fetching weather...</p>
    </div>
  );
}

export default LoadingSpinner;