import { useParams } from "react-router-dom";
import type { Invoice } from "../types/invoiceData";
import logo from "../logo/fasticore.svg";

const InvoicePage = () => {
  const { id } = useParams<{ id?: string }>();

  if (!id) {
    return <p>Invoice not found</p>; // handle undefined case
  }
  console.log(id);

  const getInvoice = () => {
    return JSON.parse(localStorage.getItem("Invoices") || "[]");
  };

  const invoices: Invoice[] = getInvoice();
  let invoice = invoices.find((inv) => inv.id == id);

  console.log(invoice);

  const today = new Date();
  const formatted = `${today.getDate()}/${
    today.getMonth() + 1
  }/${today.getFullYear()}`;

  return (
    <div>
      {" "}
      <div className="invoice-container">
        <div className="invoice">
          <div className="header-container">
            <div className="logo-container">
              <img width={100} src={logo} alt="Fasticore Logo" />
            </div>
            <h1>Invoice</h1>
          </div>

          <div className="info">
            <div className="invoice-Info ">
              <div className="first">
                <span className="i">Invoice No:</span>
                <p className="p">{invoice ? invoice.invoiceNumber : ""}</p>
              </div>
              <p>Date: {formatted}</p>
            </div>
            <div className="customer-info">
              <p className="bill">Bill TO: </p>
              <div className="jjj">
                <p>{invoice ? invoice.customerName : ""}</p>
              </div>
              <div className="jjj">
                <p>{invoice ? invoice.customerPhone : ""}</p>
              </div>
              <div className="jjj">
                <p>{invoice ? invoice.customerAddress : ""}</p>
              </div>
            </div>
          </div>

          <div className="invoice-items">
            <table className="invoice-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {!invoice
                  ? ""
                  : invoice.items.map((item, index) => (
                      <tr key={index}>
                        <td className="cell">{item.name}</td>
                        <td className="cell">{item.quantity}</td>
                        <td className="cell">{item.price}</td>
                        <td className="cell">{item.total}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
            <div className="total-container">
              <div className="total">
                <p>Grand-Total:</p>
                <p>${!invoice ? "" : invoice.grandtotal.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="footer">
            <p>Thank you.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePage;
