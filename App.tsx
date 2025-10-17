
import React, { useState } from 'react';
import { ReceiptData } from './types';
import ReceiptForm from './components/ReceiptForm';
import Receipt from './components/Receipt';

const App: React.FC = () => {
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

  const handleGenerateReceipt = (data: ReceiptData) => {
    setReceiptData(data);
  };

  const handleGoBack = () => {
    setReceiptData(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex flex-col items-center justify-center p-4 font-sans antialiased transition-colors duration-300">
        <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">Student Fee Receipt Generator</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Enter student details to generate a professional payment receipt.</p>
        </header>
        <main className="w-full max-w-2xl">
            {receiptData ? (
                <Receipt data={receiptData} onGoBack={handleGoBack} />
            ) : (
                <ReceiptForm onGenerate={handleGenerateReceipt} />
            )}
        </main>
        <footer className="mt-8 text-center text-slate-500 dark:text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Receipt Generator Inc. All rights reserved.</p>
        </footer>
    </div>
  );
};

export default App;
