import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  fromName: string;
  fromEmail: string;
  fromAddress: string;
  toName: string;
  toEmail: string;
  toAddress: string;
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  notes: string;
  currency: string;
  status: 'draft' | 'pending' | 'paid';
  createdAt: string;
}

interface InvoiceState {
  currentInvoice: Omit<Invoice, 'id' | 'createdAt' | 'status'>;
  invoiceHistory: Invoice[];
  
  setCurrentInvoice: (invoice: Partial<Omit<Invoice, 'id' | 'createdAt' | 'status'>>) => void;
  addItem: (item: InvoiceItem) => void;
  updateItem: (id: string, item: Partial<InvoiceItem>) => void;
  removeItem: (id: string) => void;
  calculateTotals: () => void;
  saveInvoice: () => void;
  loadInvoice: (id: string) => void;
  deleteInvoice: (id: string) => void;
  resetInvoice: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

const defaultInvoice = {
  invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  fromName: '',
  fromEmail: '',
  fromAddress: '',
  toName: '',
  toEmail: '',
  toAddress: '',
  items: [{ id: generateId(), description: '', quantity: 1, rate: 0, amount: 0 }],
  subtotal: 0,
  taxRate: 0,
  taxAmount: 0,
  total: 0,
  notes: '',
  currency: 'USD',
};

export const useInvoiceStore = create<InvoiceState>()(
  persist(
    (set, get) => ({
      currentInvoice: defaultInvoice,
      invoiceHistory: [],

      setCurrentInvoice: (invoice) =>
        set((state) => ({
          currentInvoice: { ...state.currentInvoice, ...invoice },
        })),

      addItem: (item) =>
        set((state) => ({
          currentInvoice: {
            ...state.currentInvoice,
            items: [...state.currentInvoice.items, item],
          },
        })),

      updateItem: (id, item) =>
        set((state) => ({
          currentInvoice: {
            ...state.currentInvoice,
            items: state.currentInvoice.items.map((i) =>
              i.id === id ? { ...i, ...item } : i
            ),
          },
        })),

      removeItem: (id) =>
        set((state) => ({
          currentInvoice: {
            ...state.currentInvoice,
            items: state.currentInvoice.items.filter((i) => i.id !== id),
          },
        })),

      calculateTotals: () => {
        const { currentInvoice } = get();
        const subtotal = currentInvoice.items.reduce(
          (sum, item) => sum + item.quantity * item.rate,
          0
        );
        const taxAmount = subtotal * (currentInvoice.taxRate / 100);
        const total = subtotal + taxAmount;

        set((state) => ({
          currentInvoice: {
            ...state.currentInvoice,
            subtotal,
            taxAmount,
            total,
          },
        }));
      },

      saveInvoice: () => {
        const { currentInvoice, invoiceHistory } = get();
        const invoice: Invoice = {
          ...currentInvoice,
          id: generateId(),
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        
        set({
          invoiceHistory: [invoice, ...invoiceHistory],
          currentInvoice: {
            ...defaultInvoice,
            invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
          },
        });
      },

      loadInvoice: (id) => {
        const { invoiceHistory } = get();
        const invoice = invoiceHistory.find((i) => i.id === id);
        if (invoice) {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { id: _ignoredId, status: _ignoredStatus, createdAt: _ignoredCreatedAt, ...current } = invoice;
          set({ currentInvoice: current });
        }
      },

      deleteInvoice: (id) =>
        set((state) => ({
          invoiceHistory: state.invoiceHistory.filter((i) => i.id !== id),
        })),

      resetInvoice: () =>
        set({
          currentInvoice: {
            ...defaultInvoice,
            invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
          },
        }),
    }),
    {
      name: 'invoice-storage',
      partialize: (state) => ({ invoiceHistory: state.invoiceHistory }),
    }
  )
);