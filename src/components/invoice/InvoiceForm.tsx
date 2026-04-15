'use client';

import { Plus, Trash2 } from '@/components/Icons';
import { useInvoiceStore, InvoiceItem } from '@/lib/store';
import { useEffect } from 'react';
import { currencies } from '@/lib/utils';

export default function InvoiceForm() {
  const { currentInvoice, setCurrentInvoice, addItem, updateItem, removeItem, calculateTotals, saveInvoice, resetInvoice } = useInvoiceStore();

  useEffect(() => {
    calculateTotals();
  }, [currentInvoice.items, currentInvoice.taxRate, calculateTotals]);

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
    const item = currentInvoice.items.find((i) => i.id === id);
    if (!item) return;

    const updatedItem = { ...item, [field]: value };
    if (field === 'quantity' || field === 'rate') {
      updatedItem.amount = updatedItem.quantity * updatedItem.rate;
    }
    updateItem(id, updatedItem);
  };

  const handleAddItem = () => {
    addItem({
      id: Math.random().toString(36).substring(2, 11),
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0,
    });
  };

  const handleSave = () => {
    saveInvoice();
  };

  const handleReset = () => {
    resetInvoice();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 p-4 glass rounded-xl">
          <h3 className="font-semibold text-lg text-primary">From (Your Details)</h3>
          <input
            type="text"
            placeholder="Your Business Name"
            className="input-field w-full"
            value={currentInvoice.fromName}
            onChange={(e) => setCurrentInvoice({ fromName: e.target.value })}
          />
          <input
            type="email"
            placeholder="Your Email"
            className="input-field w-full"
            value={currentInvoice.fromEmail}
            onChange={(e) => setCurrentInvoice({ fromEmail: e.target.value })}
          />
          <textarea
            placeholder="Your Address"
            className="input-field w-full resize-none"
            rows={2}
            value={currentInvoice.fromAddress}
            onChange={(e) => setCurrentInvoice({ fromAddress: e.target.value })}
          />
        </div>

        <div className="space-y-4 p-4 glass rounded-xl">
          <h3 className="font-semibold text-lg text-primary">To (Client Details)</h3>
          <input
            type="text"
            placeholder="Client Name"
            className="input-field w-full"
            value={currentInvoice.toName}
            onChange={(e) => setCurrentInvoice({ toName: e.target.value })}
          />
          <input
            type="email"
            placeholder="Client Email"
            className="input-field w-full"
            value={currentInvoice.toEmail}
            onChange={(e) => setCurrentInvoice({ toEmail: e.target.value })}
          />
          <textarea
            placeholder="Client Address"
            className="input-field w-full resize-none"
            rows={2}
            value={currentInvoice.toAddress}
            onChange={(e) => setCurrentInvoice({ toAddress: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 glass rounded-xl">
        <div>
          <label className="block text-sm font-medium mb-1">Invoice #</label>
          <input
            type="text"
            className="input-field w-full"
            value={currentInvoice.invoiceNumber}
            onChange={(e) => setCurrentInvoice({ invoiceNumber: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date</label>
          <input
            type="date"
            className="input-field w-full"
            value={currentInvoice.date}
            onChange={(e) => setCurrentInvoice({ date: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Due Date</label>
          <input
            type="date"
            className="input-field w-full"
            value={currentInvoice.dueDate}
            onChange={(e) => setCurrentInvoice({ dueDate: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Currency</label>
          <select
            className="input-field w-full"
            value={currentInvoice.currency}
            onChange={(e) => setCurrentInvoice({ currency: e.target.value })}
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} ({c.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg text-primary">Line Items</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-sm text-gray-500 border-b">
                <th className="text-left py-2 pr-4">Description</th>
                <th className="text-right py-2 px-4 w-24">Qty</th>
                <th className="text-right py-2 px-4 w-32">Rate</th>
                <th className="text-right py-2 px-4 w-32">Amount</th>
                <th className="py-2 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {currentInvoice.items.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-2 pr-4">
                    <input
                      type="text"
                      className="input-field w-full"
                      placeholder="Item description"
                      value={item.description}
                      onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    />
                  </td>
                  <td className="py-2 px-4">
                    <input
                      type="number"
                      className="input-field w-full text-right"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value) || 0)}
                    />
                  </td>
                  <td className="py-2 px-4">
                    <input
                      type="number"
                      className="input-field w-full text-right"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                    />
                  </td>
                  <td className="py-2 px-4 text-right font-medium">
                    {currentInvoice.currency} {item.amount.toFixed(2)}
                  </td>
                  <td className="py-2">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded"
                      disabled={currentInvoice.items.length === 1}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button
          onClick={handleAddItem}
          className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
        >
          <Plus size={18} />
          Add Item
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 glass rounded-xl">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Notes</label>
          <textarea
            className="input-field w-full resize-none"
            rows={3}
            placeholder="Payment terms, notes, or thank you message..."
            value={currentInvoice.notes}
            onChange={(e) => setCurrentInvoice({ notes: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium mb-1">Tax Rate (%)</label>
          <input
            type="number"
            className="input-field w-full"
            min="0"
            max="100"
            step="0.1"
            value={currentInvoice.taxRate}
            onChange={(e) => setCurrentInvoice({ taxRate: parseFloat(e.target.value) || 0 })}
          />
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span className="font-medium">
              {currentInvoice.currency} {currentInvoice.subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Tax ({currentInvoice.taxRate}%):</span>
            <span className="font-medium">
              {currentInvoice.currency} {currentInvoice.taxAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold text-primary">
            <span>Total:</span>
            <span>{currentInvoice.currency} {currentInvoice.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button onClick={handleSave} className="btn-primary flex-1">
          Save Invoice
        </button>
        <button onClick={handleReset} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          New Invoice
        </button>
      </div>
    </div>
  );
}