export interface Item {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  items: Item[];
  grandtotal: number;
}

export type ThemeContextType = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};


export type Invoiceprops = {
  invoice: Invoice;
  isContentEditable: boolean;
  handleClick: (e: React.MouseEvent<HTMLHeadingElement, MouseEvent>) => void;
  updateFields: (field: keyof Invoice, value: string) => void;
  updateItems: (index: number, field: keyof Item, value: string) => void;
  addItem: () => void;
  removeItem: (index: number) => void;
  saveInvoice: () => void;
  formatted: string;
};