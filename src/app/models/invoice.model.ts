export interface InvoiceItem {
  id?: number;
  itemName: string;
  quantity: number;
  rate: number;
  total: number;
}

export interface Invoice {
  id?: number;
  invoiceNumber: string;
  invoiceDate: string;
  fromName: string;
  fromAddress: string;
  toName: string;
  toAddress: string;
  items: InvoiceItem[];
  totalAmount: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateInvoiceRequest {
  fromName: string;
  fromAddress: string;
  toName: string;
  toAddress: string;
  invoiceDate: string;
  items: {
    itemName: string;
    quantity: number;
    rate: number;
  }[];
}

export interface InvoiceListResponse {
  invoices: Invoice[];
  total: number;
  page: number;
  limit: number;
}

