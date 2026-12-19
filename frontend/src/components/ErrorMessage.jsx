import React from 'react';

function ErrorMessage({ message = 'Something went wrong. Please try again.' }) {
  return (
    <div className="alert alert-error" role="alert">
      <strong>Error:</strong> {message}
    </div>
  );
}

export default ErrorMessage;
