"use client";

import React, { useState, useRef, useEffect } from "react";
import { ReceiptData } from "@/types";
import { ReceiptPreview } from "./ReceiptPreview";
import { generateReceiptNumber } from "@/lib/utils";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Download, Printer, RefreshCw, CheckCircle, X } from "lucide-react";

const initialData: Partial<ReceiptData> = {
  receiptNumber: generateReceiptNumber(),
  paymentDate: new Date().toISOString().split("T")[0],
  paymentMethod: "bank transfer",
  rentDuration: "yearly",
};

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 text-slate-400 hover:text-white transition">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export const ReceiptGenerator = () => {
  const [data, setData] = useState<Partial<ReceiptData>>(initialData);
  const [savedReceipts, setSavedReceipts] = useState<ReceiptData[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("rentify_receipts");
    if (saved) {
      setSavedReceipts(JSON.parse(saved));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: ["annualRent", "amountPaid", "previousDebt"].includes(name)
        ? Number(value) || 0
        : value,
    }));
  };

  const saveReceipt = (silent = false) => {
    const newReceipt = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    } as ReceiptData;
    const updated = [newReceipt, ...savedReceipts].slice(0, 5);
    setSavedReceipts(updated);
    localStorage.setItem("rentify_receipts", JSON.stringify(updated));
    if (!silent) setToast("Receipt saved successfully!");
  };

  const handleDownloadPDF = async () => {
    if (!receiptRef.current) return;
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
        // Ignore elements that may cause color parsing issues
        ignoreElements: (el) => el.tagName === "SCRIPT" || el.tagName === "STYLE",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Receipt-${data.receiptNumber || "REC"}.pdf`);
      saveReceipt(true);
      setToast("PDF downloaded successfully!");
    } catch (error) {
      console.error("Failed to generate PDF", error);
      setToast("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
    saveReceipt(true);
    setToast("Sent to printer!");
  };

  const handleClear = () => {
    setData({
      ...initialData,
      receiptNumber: generateReceiptNumber(),
    });
  };

  return (
    <>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form Section */}
          <div className="flex-1 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 print:hidden">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800">Receipt Details</h2>
              <button
                onClick={handleClear}
                className="text-sm font-medium text-slate-500 hover:text-slate-800 flex items-center gap-2 transition"
              >
                <RefreshCw className="w-4 h-4" />
                Clear Form
              </button>
            </div>

            <form className="space-y-8">
              {/* Landlord Info */}
              <section>
                <h3 className="text-sm font-bold text-[#0d9488] uppercase tracking-wider mb-4">
                  Landlord / Agent Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input type="text" name="landlordName" value={data.landlordName || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input type="text" name="landlordPhone" value={data.landlordPhone || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. 08012345678" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <input type="email" name="landlordEmail" value={data.landlordEmail || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. landlord@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Property Address</label>
                    <input type="text" name="propertyAddress" value={data.propertyAddress || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. 123 Main St, Lagos" />
                  </div>
                </div>
              </section>

              {/* Tenant Info */}
              <section>
                <h3 className="text-sm font-bold text-[#0d9488] uppercase tracking-wider mb-4">
                  Tenant Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tenant Name</label>
                    <input type="text" name="tenantName" value={data.tenantName || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. Jane Smith" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input type="text" name="tenantPhone" value={data.tenantPhone || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. 09087654321" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Room / Apartment Description</label>
                    <input type="text" name="roomDescription" value={data.roomDescription || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. Flat 4, Block B" />
                  </div>
                </div>
              </section>

              {/* Payment Info */}
              <section>
                <h3 className="text-sm font-bold text-[#0d9488] uppercase tracking-wider mb-4">
                  Payment Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Receipt Number</label>
                    <input type="text" name="receiptNumber" value={data.receiptNumber || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Payment Date</label>
                    <input type="date" name="paymentDate" value={data.paymentDate || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Annual Rent (₦)</label>
                    <input type="number" name="annualRent" value={data.annualRent || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Previous Debt (₦)</label>
                    <input type="number" name="previousDebt" value={data.previousDebt || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Amount Paid (₦)</label>
                    <input type="number" name="amountPaid" value={data.amountPaid || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Payment Method</label>
                    <select name="paymentMethod" value={data.paymentMethod || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition">
                      <option value="cash">Cash</option>
                      <option value="bank transfer">Bank Transfer</option>
                      <option value="pos">POS</option>
                      <option value="cheque">Cheque</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rent Start Date</label>
                    <input type="date" name="rentStartDate" value={data.rentStartDate || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rent End Date</label>
                    <input type="date" name="rentEndDate" value={data.rentEndDate || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rent Duration</label>
                    <select name="rentDuration" value={data.rentDuration || ""} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition">
                      <option value="monthly">Monthly</option>
                      <option value="yearly">Yearly</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purpose / Description</label>
                    <textarea name="purpose" value={data.purpose || ""} onChange={handleChange} rows={2} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-[#0d9488] focus:border-[#0d9488] outline-none transition" placeholder="e.g. Payment for previous rent debt and one-year rent renewal"></textarea>
                  </div>
                </div>
              </section>
            </form>
          </div>

          {/* Preview Section */}
          <div className="flex-1 lg:max-w-[820px] flex flex-col gap-6">
            <div className="sticky top-6">
              {/* Action buttons bar — hidden when printing */}
              <div className="bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 mb-6 flex justify-between items-center print:hidden">
                <h2 className="font-bold text-slate-800">Live Preview</h2>
                <div className="flex gap-3">
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 rounded-lg font-medium transition"
                  >
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                  <button
                    onClick={handleDownloadPDF}
                    disabled={isGenerating}
                    className="flex items-center gap-2 px-4 py-2 bg-[#0d9488] text-white hover:bg-[#0f766e] rounded-lg font-medium shadow-md transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Download className="w-4 h-4" />
                    {isGenerating ? "Generating..." : "Download PDF"}
                  </button>
                </div>
              </div>

              {/* Receipt preview — this wrapper gets the print id */}
              <div
                id="printable-receipt"
                className="overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/60 rounded-sm"
              >
                {/*
                  Scale the 800px receipt to fit the container width.
                  We use a transform-origin: top-left approach via inline style
                  so it shrinks cleanly on mobile without horizontal scroll.
                */}
                <div
                  className="origin-top-left"
                  style={{
                    width: "800px",
                    transform: "scale(var(--receipt-scale, 1))",
                    transformOrigin: "top left",
                  }}
                  ref={(el) => {
                    if (el) {
                      const parent = el.parentElement;
                      if (parent) {
                        const scale = Math.min(1, parent.clientWidth / 800);
                        el.style.setProperty("--receipt-scale", String(scale));
                        el.style.transform = `scale(${scale})`;
                        parent.style.height = `${800 * scale * (el.scrollHeight / 800)}px`;
                      }
                    }
                  }}
                >
                  <ReceiptPreview data={data} ref={receiptRef} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Receipts */}
        {savedReceipts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-slate-200 print:hidden">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Recent Receipts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedReceipts.map((receipt) => (
                <div
                  key={receipt.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer"
                  onClick={() => setData(receipt)}
                >
                  <p className="font-bold text-slate-800">{receipt.tenantName || "Unnamed Tenant"}</p>
                  <p className="text-sm text-slate-500 mb-4">{receipt.receiptNumber}</p>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-slate-600">{new Date(receipt.createdAt).toLocaleDateString()}</span>
                    <span className="text-[#0d9488]">Load Receipt &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
