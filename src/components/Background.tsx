import React from 'react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0502]">
      <div 
        className="absolute inset-0 opacity-80 blur-[60px]"
        style={{
          background: `
            radial-gradient(circle at 50% 30%, #3a1510 0%, transparent 60%),
            radial-gradient(circle at 10% 80%, #ff4e00 0%, transparent 50%),
            radial-gradient(circle at 90% 10%, #4e00ff 0%, transparent 40%)
          `
        }}
      />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
    </div>
  );
};
