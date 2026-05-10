"use client";

import React, { useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { ReceiptGenerator } from "@/components/ReceiptGenerator";
import { FileText } from "lucide-react";

export default function Page() {
  const [started, setStarted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setStarted(false)}
          >
            <div className="bg-primary-600 p-1.5 rounded-lg group-hover:bg-primary-700 transition">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">Rentify<span className="text-primary-600">Receipts</span></span>
          </div>
          {started && (
            <button
              onClick={() => setStarted(false)}
              className="text-sm font-medium text-slate-500 hover:text-slate-900 transition"
            >
              Back to Home
            </button>
          )}
        </div>
      </header>

      <main className="flex-1">
        {!started ? (
          <LandingPage onStart={() => setStarted(true)} />
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ReceiptGenerator />
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 text-center">
        <p className="text-slate-500 font-medium">
          Powered by <span className="text-primary-600 font-bold">CodedDevs Technology LTD</span>
        </p>
        <p className="text-slate-400 text-sm mt-2">
          &copy; {new Date().getFullYear()} Rentify Receipts. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
