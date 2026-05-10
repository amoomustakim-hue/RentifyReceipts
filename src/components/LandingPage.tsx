"use client";

import React from "react";
import { FileText, Calculator, FileCheck2, Printer, CalendarDays } from "lucide-react";

export const LandingPage = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center pt-16 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center justify-center p-3 bg-primary-100 rounded-2xl mb-6 shadow-inner">
          <FileText className="w-10 h-10 text-primary-600" />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Rentify Receipts
        </h1>
        <p className="text-2xl text-slate-600 font-medium mb-4">
          Generate clean rent receipts in seconds.
        </p>
        <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto">
          A simple tool for landlords, agents, and property managers to create professional rent receipts for tenants. No signup required.
        </p>
        <button
          onClick={onStart}
          className="bg-primary-600 text-white hover:bg-primary-700 px-8 py-4 rounded-full text-lg font-bold shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:-translate-y-1 transition-all duration-200 ease-in-out"
        >
          Create Receipt Now
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto w-full">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <FileCheck2 className="w-8 h-8 text-primary-500 mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">Instant PDF Receipt</h3>
          <p className="text-slate-500 text-sm">Download your receipt as a professional, high-quality PDF instantly.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <Calculator className="w-8 h-8 text-primary-500 mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">Smart Calculations</h3>
          <p className="text-slate-500 text-sm">Automatically calculates previous debts, expected balances, and monthly breakdown.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <Printer className="w-8 h-8 text-primary-500 mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">Print-Ready Format</h3>
          <p className="text-slate-500 text-sm">Clean, A4-optimized design that looks great when printed directly.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <CalendarDays className="w-8 h-8 text-primary-500 mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">Flexible Rent Periods</h3>
          <p className="text-slate-500 text-sm">Works seamlessly for yearly, monthly, and custom rent durations.</p>
        </div>
      </div>
    </div>
  );
};
