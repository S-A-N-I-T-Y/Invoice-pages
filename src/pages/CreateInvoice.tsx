import { useState } from "react";
import type { Invoice, Item } from "../types/invoiceData";
// import { useTheme } from "../App";
import "../css/createInvoice.modules.css";
import Template from "../components/Template";
import { useNavigate } from "react-router-dom";

const CreateInvoice = () => {
  const [invoice, setInvoice] = useState<Invoice>({
    id: Date.now().toString(),
    invoiceNumber: "001",
    customerName: "Okpara Justin",
    customerAddress: "Independence Layout, Enugu State",
    customerPhone: "07083852076",
    items: [
      {
        name: "Web Development",
        quantity: 1,
        price: 20,
        total: 20,
      },
    ],
    grandtotal: 20,
  });
  const [isContentEditable, setIsContentEditable] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLHeadingElement, MouseEvent>) => {
    setIsContentEditable(true);
    console.log(e.target);
  };

  const updateFields = (field: keyof Invoice, value: string) => {
    setInvoice({ ...invoice, [field]: value });
    console.log(field, value);
  };

  const updateItems = (index: number, field: keyof Item, value: string) => {
    // copy the invoice items into a new array
    const updatedItems = [...invoice.items];
    // set newValue to be value gotten and also a type of number incase if price of quantity
    let newValue: string | number = value;

    if (field === "price" || field === "quantity") {
      newValue = Number(value) || 0;
    }

    updatedItems[index] = { ...updatedItems[index], [field]: value };
    updatedItems[index].total =
      updatedItems[index].quantity * updatedItems[index].price;

    let GrandTotal = updatedItems.reduce((a, b) => a + b.total, 0);

    setInvoice({ ...invoice, items: updatedItems, grandtotal: GrandTotal });
  };

  const addItem = () => {
    setInvoice({
      ...invoice,
      items: [...invoice.items, { name: "", quantity: 1, price: 0, total: 0 }],
    });
  };

  const removeItem = (index: number) => {
    const updatedItems = invoice.items.filter((_item, i) => i !== index);
    const newGrandTotal = invoice.items.reduce(
      (a, b) => a + Number(b.total),
      0
    );

    setInvoice({ ...invoice, items: updatedItems, grandtotal: newGrandTotal });
  };

  const navigate = useNavigate();

  const saveInvoice = () => {
    const storedInvoices = localStorage.getItem("Invoices");
    console.log(storedInvoices);
    const invoices = storedInvoices ? JSON.parse(storedInvoices) : [];
    invoices.push(invoice);
    localStorage.setItem("Invoices", JSON.stringify(invoices));
    navigate("/view-invoices");
  };

  const today = new Date();
  const formatted = `${today.getDate()}/${
    today.getMonth() + 1
  }/${today.getFullYear()}`;

  return (
    <Template
      invoice={invoice}
      isContentEditable={isContentEditable}
      handleClick={handleClick}
      updateFields={updateFields}
      updateItems={updateItems}
      addItem={addItem}
      removeItem={removeItem}
      saveInvoice={saveInvoice}
      formatted={formatted}
    />
  );
};

export default CreateInvoice;
