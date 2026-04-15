'use client';

import ClientOnly from '@/components/ClientOnly';
import InvoiceForm from '@/components/invoice/InvoiceForm';
import InvoicePreview from '@/components/invoice/InvoicePreview';
import HistoryTable from '@/components/invoice/HistoryTable';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Create Invoice</h2>
        <p className="text-gray-500">Fill in the details below to create a professional invoice</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div>
          <ClientOnly fallback={<div className="p-8 text-center">Loading...</div>}>
            <InvoiceForm />
          </ClientOnly>
        </div>
        <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:overflow-y-auto">
          <ClientOnly fallback={<div className="p-8 text-center">Loading...</div>}>
            <InvoicePreview />
          </ClientOnly>
        </div>
      </div>

      <div id="history" className="mb-12">
        <ClientOnly fallback={<div className="p-8 text-center">Loading...</div>}>
          <HistoryTable />
        </ClientOnly>
      </div>
    </div>
  );
}