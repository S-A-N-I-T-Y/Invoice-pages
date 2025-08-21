import { useState } from "react";
import type { Invoice } from "../types/invoiceData";
import { Link, useNavigate } from "react-router-dom";
import "../css/viewinvoice.modules.css";

const ViewInvoices = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    return JSON.parse(localStorage.getItem("Invoices") || "[]");
  });
  console.log(invoices);

  const handleDelete = (id: string) => {
    const UpdatedInvoices = invoices.filter((inv) => inv.id !== id);
    setInvoices(UpdatedInvoices);
    localStorage.setItem("Invoices", JSON.stringify(UpdatedInvoices));
  };

  const navigate = useNavigate();

  return (
    <div className="view">
      <div className="view-head">
        <h2>Saved Invoices</h2>
        <button
          className="view-button"
          onClick={() => navigate("/create-invoice")}
        >
          Create Invoice
        </button>
      </div>
      {invoices.length === 0 ? (
        <p>No Invoices Found </p>
      ) : (
        <p>No of Invoices: {invoices.length}</p>
      )}
      <ul>
        {invoices.map((inv) => (
          <li key={inv.id}>
            <Link to={`/invoice/${inv.id}`}>
              <p>Inv No: {inv.invoiceNumber}</p>
              <span>Customer Name: {inv.customerName}</span>
            </Link>
            <button
              onClick={() => handleDelete(inv.id)}
              className="view-button view-delete"
            >
              <i className="fa fa-trash" aria-hidden="true"></i>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ViewInvoices;
