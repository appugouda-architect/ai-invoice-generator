'use client';

import { FileText, Edit, Trash2 } from '@/components/Icons';
import { useInvoiceStore } from '@/lib/store';
import { formatCurrency, formatDate } from '@/lib/utils';
export default function HistoryTable() {
  const { invoiceHistory, loadInvoice, deleteInvoice } = useInvoiceStore();

  const handleLoad = (id: string) => {
    loadInvoice(id);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      deleteInvoice(id);
    }
  };

  if (invoiceHistory.length === 0) {
    return (
      <div className="text-center py-12 glass rounded-xl">
        <FileText size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500">No invoices yet. Create your first invoice above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-xl text-primary">Invoice History</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-sm text-gray-500">
              <th className="text-left py-3 pr-4">Invoice #</th>
              <th className="text-left py-3 pr-4">Client</th>
              <th className="text-left py-3 pr-4">Date</th>
              <th className="text-right py-3 pr-4">Total</th>
              <th className="text-center py-3 pr-4">Status</th>
              <th className="text-right py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoiceHistory.map((invoice) => (
              <tr key={invoice.id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="py-3 pr-4 font-medium">{invoice.invoiceNumber}</td>
                <td className="py-3 pr-4">{invoice.toName}</td>
                <td className="py-3 pr-4 text-gray-500">{formatDate(invoice.date)}</td>
                <td className="py-3 pr-4 text-right font-medium">
                  {formatCurrency(invoice.total, invoice.currency)}
                </td>
                <td className="py-3 pr-4 text-center">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      invoice.status === 'paid'
                        ? 'bg-green-100 text-green-700'
                        : invoice.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleLoad(invoice.id)}
                      className="p-1 text-primary hover:bg-primary/10 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(invoice.id)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-500 text-right">
        {invoiceHistory.length} invoice{invoiceHistory.length !== 1 ? 's' : ''} saved
      </p>
    </div>
  );
}