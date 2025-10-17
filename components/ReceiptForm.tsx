import React, { useState } from 'react';
import type { ReceiptData } from '../types';

interface ReceiptFormProps {
  onGenerate: (data: ReceiptData) => void;
}

const ReceiptForm: React.FC<ReceiptFormProps> = ({ onGenerate }) => {
  const [formData, setFormData] = useState<ReceiptData>({
    name: '',
    idNumber: '',
    session: '',
    semester: '',
    fee: '',
    extraFees: [{ description: '', amount: '' }],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleExtraFeeChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newExtraFees = [...formData.extraFees];
    newExtraFees[index] = { ...newExtraFees[index], [name]: value };
    setFormData(prev => ({ ...prev, extraFees: newExtraFees }));
  };

  const addExtraFee = () => {
    setFormData(prev => ({
        ...prev,
        extraFees: [...prev.extraFees, { description: '', amount: '' }]
    }));
  };

  const removeExtraFee = (index: number) => {
    const newExtraFees = formData.extraFees.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, extraFees: newExtraFees }));
  };


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedExtraFees = formData.extraFees.filter(
      fee => fee.description.trim() !== '' && fee.amount.trim() !== '' && parseFloat(fee.amount) > 0
    );
    onGenerate({ ...formData, extraFees: cleanedExtraFees });
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg transition-colors duration-300">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                    placeholder="e.g., John Doe"
                />
            </div>
            <div>
                <label htmlFor="idNumber" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">ID Number</label>
                <input
                    type="text"
                    name="idNumber"
                    id="idNumber"
                    value={formData.idNumber}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                    placeholder="e.g., 2024-00123"
                />
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="session" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Session</label>
                <input
                    type="text"
                    name="session"
                    id="session"
                    value={formData.session}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                    placeholder="e.g., 2024-2025"
                />
            </div>
            <div>
                <label htmlFor="semester" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Semester</label>
                <input
                    type="text"
                    name="semester"
                    id="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                    placeholder="e.g., 4th"
                />
            </div>
        </div>

        <div>
            <label htmlFor="fee" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Semester Fee (৳)</label>
            <input
                type="number"
                name="fee"
                id="fee"
                value={formData.fee}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                placeholder="e.g., 15000.00"
            />
        </div>

        <div className="space-y-4 border-t border-slate-200 dark:border-slate-700 pt-6">
          <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">Extra Fees</h3>
          {formData.extraFees.map((extraFee, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
              <div className="md:col-span-2">
                <label htmlFor={`extraFeeDescription-${index}`} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description <span className="text-slate-400">(Optional)</span></label>
                <input
                  type="text"
                  name="description"
                  id={`extraFeeDescription-${index}`}
                  value={extraFee.description}
                  onChange={(e) => handleExtraFeeChange(index, e)}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                  placeholder="e.g., Lab Fee"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor={`extraFeeAmount-${index}`} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (৳)</label>
                <input
                  type="number"
                  name="amount"
                  id={`extraFeeAmount-${index}`}
                  value={extraFee.amount}
                  onChange={(e) => handleExtraFeeChange(index, e)}
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                  placeholder="e.g., 500.00"
                />
              </div>
              <div className="md:col-span-1 flex items-end h-full">
                {formData.extraFees.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExtraFee(index)}
                    className="mt-1 w-full h-10 px-4 py-2 border border-red-500 text-red-500 rounded-md shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-offset-slate-900 transition-colors"
                    aria-label={`Remove fee ${index + 1}`}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          ))}
          <div>
            <button
              type="button"
              onClick={addExtraFee}
              className="mt-2 w-full flex justify-center py-2 px-4 border border-dashed border-slate-400 dark:border-slate-600 rounded-md shadow-sm text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900 transition-colors"
            >
              + Add More Fee
            </button>
          </div>
        </div>
        
        <div className="pt-4">
            <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900 transition-colors"
            >
                Generate Receipt
            </button>
        </div>
      </form>
    </div>
  );
};

export default ReceiptForm;