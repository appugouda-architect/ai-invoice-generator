'use client';

import { Download, Printer } from '@/components/Icons';
import { useInvoiceStore } from '@/lib/store';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function InvoicePreview() {
  const { currentInvoice } = useInvoiceStore();

  const handleDownload = async () => {
    const html2canvas = (await import('html2canvas')).default;
    const { jsPDF } = await import('jspdf');

    const element = document.getElementById('invoice-preview-content');
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 0;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    pdf.save(`${currentInvoice.invoiceNumber}.pdf`);
  };

  const handlePrint = () => {
    const printContent = document.getElementById('invoice-preview-content');
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const styles = `
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; padding: 40px; }
        .invoice { max-width: 800px; margin: 0 auto; }
        h1 { color: #7c3aed; margin-bottom: 8px; }
        .flex { display: flex; }
        .justify-between { justify-content: space-between; }
        .items-start { align-items: flex-start; }
        .mb-8 { margin-bottom: 32px; }
        .grid { display: grid; }
        .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
        .gap-8 { gap: 32px; }
        table { width: 100%; margin-bottom: 32px; border-collapse: collapse; }
        th, td { padding: 12px; text-align: left; }
        .text-right { text-align: right; }
        .border-b-2 { border-bottom: 2px solid #e5e7eb; }
        .border-b { border-bottom: 1px solid #f3f4f6; }
        .font-bold { font-weight: bold; }
        .text-xl { font-size: 1.25rem; }
        .w-64 { width: 16rem; }
        .text-gray-500 { color: #6b7280; }
        .text-primary { color: #7c3aed; }
        .border-t { border-top: 1px solid #e5e7eb; }
        .pt-2 { padding-top: 8px; }
        .pt-4 { padding-top: 16px; }
      </style>
    `;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${currentInvoice.invoiceNumber}</title>
          ${styles}
        </head>
        <body>
          <div class="invoice">
            ${printContent.innerHTML}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center gap-2">
        <h2 className="font-semibold text-xl" style={{ color: '#7c3aed' }}>Live Preview</h2>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
          >
            <Printer size={18} />
            Print
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#7c3aed', color: 'white' }}
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </div>

      <div id="invoice-preview-content" className="invoice-preview bg-white dark:bg-zinc-900">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#7c3aed' }}>INVOICE</h1>
            <p className="text-gray-500">#{currentInvoice.invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-lg">{currentInvoice.fromName || 'Your Business Name'}</p>
            <p className="text-gray-500 text-sm">{currentInvoice.fromEmail}</p>
            <p className="text-gray-500 text-sm whitespace-pre-line">{currentInvoice.fromAddress}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <p className="text-gray-500 text-sm mb-1">Bill To:</p>
            <p className="font-semibold">{currentInvoice.toName || 'Client Name'}</p>
            <p className="text-gray-500 text-sm">{currentInvoice.toEmail}</p>
            <p className="text-gray-500 text-sm whitespace-pre-line">{currentInvoice.toAddress}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-sm mb-1">Date:</p>
            <p className="font-medium">{formatDate(currentInvoice.date)}</p>
            <p className="text-gray-500 text-sm mt-2">Due Date:</p>
            <p className="font-medium">{formatDate(currentInvoice.dueDate)}</p>
          </div>
        </div>

        <table className="w-full mb-8">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3">Description</th>
              <th className="text-right py-3 w-24">Qty</th>
              <th className="text-right py-3 w-32">Rate</th>
              <th className="text-right py-3 w-32">Amount</th>
            </tr>
          </thead>
          <tbody>
            {currentInvoice.items.map((item) => (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="py-3">{item.description || '-'}</td>
                <td className="py-3 text-right">{item.quantity}</td>
                <td className="py-3 text-right">{formatCurrency(item.rate, currentInvoice.currency)}</td>
                <td className="py-3 text-right">{formatCurrency(item.amount, currentInvoice.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end mb-8">
          <div className="w-64 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal:</span>
              <span>{formatCurrency(currentInvoice.subtotal, currentInvoice.currency)}</span>
            </div>
            {currentInvoice.taxRate > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-500">Tax ({currentInvoice.taxRate}%):</span>
                <span>{formatCurrency(currentInvoice.taxAmount, currentInvoice.currency)}</span>
              </div>
            )}
            <div className="flex justify-between text-xl font-bold border-t pt-2" style={{ color: '#7c3aed' }}>
              <span>Total:</span>
              <span>{formatCurrency(currentInvoice.total, currentInvoice.currency)}</span>
            </div>
          </div>
        </div>

        {currentInvoice.notes && (
          <div className="border-t pt-4">
            <p className="text-gray-500 text-sm mb-1">Notes:</p>
            <p className="text-sm whitespace-pre-line">{currentInvoice.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}