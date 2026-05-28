import React from 'react';
import QuoteForm from './components/QuoteForm';
import './App.css';
import './index.css';

function App() {
  return (
    <div className="bg-gray-200 min-h-screen py-4 sm:py-12 px-2 sm:px-4 flex items-start justify-center">
      <QuoteForm />
    </div>
  );
}

export default App;
