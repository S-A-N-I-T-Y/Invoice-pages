// import type { Invoice } from "../types/invoiceData";
import type { Invoiceprops } from "../types/invoiceData";

const Template = ({
  invoice,
  isContentEditable,
  handleClick,
  updateFields,
  updateItems,
  addItem,
  removeItem,
  saveInvoice,
  formatted,
}: Invoiceprops) => {
  return (
    <div>
      {" "}
      <div className="invoice-container">
        <div className="invoice">
          <div className="header-container">
            <div className="logo-container">
              <img
                width={100}
                src="src/logo/fasticore.svg"
                alt="Fasticore Logo"
              />
            </div>
            <h1>Invoice</h1>
          </div>

          <div className="info">
            <div className="invoice-Info ">
              <div className="first">
                <span className="i">Invoice No:</span>
                <p
                  className="p"
                  onClick={(e) => handleClick(e)}
                  contentEditable={isContentEditable}
                  suppressContentEditableWarning={true}
                  onBlur={(e) =>
                    updateFields(
                      "invoiceNumber",
                      e.currentTarget.textContent || ""
                    )
                  }
                >
                  {invoice.invoiceNumber}
                </p>
              </div>
              <p>Date: {formatted}</p>
            </div>
            <div className="customer-info">
              <p className="bill">Bill TO: </p>
              <div className="jjj">
                <p
                  onClick={(e) => handleClick(e)}
                  contentEditable={isContentEditable}
                  suppressContentEditableWarning={true}
                  onBlur={(e) =>
                    updateFields(
                      "customerName",
                      e.currentTarget.textContent || ""
                    )
                  }
                >
                  {invoice.customerName}
                </p>
              </div>
              <div className="jjj">
                <p
                  onClick={(e) => handleClick(e)}
                  contentEditable={isContentEditable}
                  suppressContentEditableWarning={true}
                  onBlur={(e) =>
                    updateFields(
                      "customerPhone",
                      e.currentTarget.textContent || ""
                    )
                  }
                >
                  {invoice.customerPhone}
                </p>
              </div>
              <div className="jjj">
                <p
                  onClick={(e) => handleClick(e)}
                  contentEditable={isContentEditable}
                  suppressContentEditableWarning={true}
                  onBlur={(e) =>
                    updateFields(
                      "customerAddress",
                      e.currentTarget.textContent || ""
                    )
                  }
                >
                  {invoice.customerAddress}
                </p>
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
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {invoice.items.map((item, index) => (
                  <tr key={index}>
                    <td
                      className="cell"
                      onClick={(e) => handleClick(e)}
                      contentEditable={isContentEditable}
                      suppressContentEditableWarning={true}
                      onBlur={(e) =>
                        updateItems(
                          index,
                          "name",
                          e.currentTarget.textContent || ""
                        )
                      }
                    >
                      {item.name}
                    </td>
                    <td
                      className="cell"
                      onClick={(e) => handleClick(e)}
                      contentEditable={isContentEditable}
                      suppressContentEditableWarning={true}
                      onBlur={(e) =>
                        updateItems(
                          index,
                          "quantity",
                          e.currentTarget.textContent || ""
                        )
                      }
                    >
                      {item.quantity}
                    </td>
                    <td
                      className="cell"
                      onClick={(e) => handleClick(e)}
                      contentEditable={isContentEditable}
                      suppressContentEditableWarning={true}
                      onBlur={(e) =>
                        updateItems(
                          index,
                          "price",
                          e.currentTarget.textContent || ""
                        )
                      }
                    >
                      {item.price}
                    </td>
                    <td
                      className="cell"
                      onClick={(e) => handleClick(e)}
                      contentEditable={isContentEditable}
                      suppressContentEditableWarning={true}
                      onBlur={(e) =>
                        updateItems(
                          index,
                          "total",
                          e.currentTarget.textContent || ""
                        )
                      }
                    >
                      {item.total}
                    </td>
                    <td>
                      <button onClick={() => removeItem(index)}>
                        <i className="fa fa-trash" aria-hidden="true"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="total-container">
              <div className="total">
                <p>Grand-Total:</p>
                <p>${invoice.grandtotal.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="actions">
            <button className="add" onClick={() => addItem()}>
              Add Item{" "}
            </button>
            <button className="save" onClick={() => saveInvoice()}>
              Save Invoice
            </button>
          </div>

          <div className="footer">
            <p>Thank you.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Template;
