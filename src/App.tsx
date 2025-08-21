import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";
import CreateInvoice from "./pages/CreateInvoice";
import ViewInvoices from "./pages/ViewInvoices";
import React, { createContext, useContext, useState } from "react";
import type { ThemeContextType } from "./types/invoiceData";
import InvoicePage from "./pages/InvoicePage";

// Initalize context
const ThemeContext = createContext<ThemeContextType | null>(null);

// Initailize Context Provider
export const themeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error("use theme must have a theme context and provider");
  return context;
};

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-invoice" element={<CreateInvoice />} />
          <Route path="/view-invoices" element={<ViewInvoices />} />
          <Route path="/invoice/:id" element={<InvoicePage/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
