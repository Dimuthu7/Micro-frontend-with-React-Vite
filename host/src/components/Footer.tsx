import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-center text-gray-600 text-sm">
          Built with React, TypeScript, Vite, Tailwind CSS & Module Federation
        </p>
      </div>
    </footer>
  );
};

