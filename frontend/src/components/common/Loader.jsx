import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="loader-container">
      <Loader2 size={48} className="loader-spinner" />
      <p>{message}</p>
    </div>
  );
};

export default Loader;