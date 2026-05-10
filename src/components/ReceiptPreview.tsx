"use client";

import React, { forwardRef } from "react";
import { format, parseISO } from "date-fns";
import { ReceiptData } from "@/types";
import { formatNaira } from "@/lib/utils";

interface ReceiptPreviewProps {
  data: Partial<ReceiptData>;
}

// ReceiptPreview uses only inline styles / explicit hex colors
// so html2canvas never encounters unsupported OKLCH/LAB color functions.
export const ReceiptPreview = forwardRef<HTMLDivElement, ReceiptPreviewProps>(
  ({ data }, ref) => {
    const totalExpected = (data.annualRent || 0) + (data.previousDebt || 0);
    const balanceRemaining = totalExpected - (data.amountPaid || 0);
    const monthlyRent = (data.annualRent || 0) / 12;

    const tealLight = "#f0fdfa";
    const tealText = "#0f766e";

    return (
      <div
        ref={ref}
        style={{
          width: "800px",
          backgroundColor: "#ffffff",
          padding: "48px",
          color: "#0f172a",
          fontFamily: "Arial, Helvetica, sans-serif",
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            borderBottom: "2px solid #e2e8f0",
            paddingBottom: "32px",
            marginBottom: "32px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
              <div style={{ backgroundColor: "#0d9488", borderRadius: "8px", padding: "6px 10px" }}>
                <span style={{ color: "#ffffff", fontWeight: "bold", fontSize: "14px" }}>RR</span>
              </div>
              <h1 style={{ fontSize: "32px", fontWeight: "900", color: "#0f172a", margin: 0, textTransform: "uppercase", letterSpacing: "-0.5px" }}>
                Rent Receipt
              </h1>
            </div>
            <p style={{ margin: "4px 0", color: "#64748b", fontSize: "14px" }}>
              <strong style={{ color: "#0f172a" }}>Receipt No:</strong> {data.receiptNumber || "XXX-XXX"}
            </p>
            <p style={{ margin: "4px 0", color: "#64748b", fontSize: "14px" }}>
              <strong style={{ color: "#0f172a" }}>Date Issued:</strong>{" "}
              {data.paymentDate ? format(parseISO(data.paymentDate), "MMMM dd, yyyy") : "---"}
            </p>
          </div>

          <div style={{ textAlign: "right" }}>
            <p style={{ fontWeight: "700", fontSize: "18px", color: "#0f172a", margin: "0 0 6px 0" }}>
              {data.landlordName || "Landlord / Agent Name"}
            </p>
            <p style={{ color: "#475569", fontSize: "13px", margin: "2px 0" }}>{data.propertyAddress || "Property Address"}</p>
            <p style={{ color: "#475569", fontSize: "13px", margin: "2px 0" }}>{data.landlordPhone || "Phone Number"}</p>
            <p style={{ color: "#475569", fontSize: "13px", margin: "2px 0" }}>{data.landlordEmail || "Email Address"}</p>
          </div>
        </div>

        {/* Tenant Info */}
        <div
          style={{
            backgroundColor: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "24px",
            marginBottom: "32px",
          }}
        >
          <p style={{ fontSize: "11px", fontWeight: "700", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 16px 0" }}>
            Received From
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 4px 0" }}>Tenant Name</p>
              <p style={{ fontWeight: "600", fontSize: "16px", margin: 0 }}>{data.tenantName || "---"}</p>
            </div>
            <div>
              <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 4px 0" }}>Phone Number</p>
              <p style={{ fontWeight: "600", fontSize: "16px", margin: 0 }}>{data.tenantPhone || "---"}</p>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 4px 0" }}>Room / Apartment</p>
              <p style={{ fontWeight: "600", fontSize: "16px", margin: 0 }}>{data.roomDescription || "---"}</p>
            </div>
          </div>
        </div>

        {/* Payment Breakdown */}
        <div style={{ marginBottom: "32px" }}>
          <p style={{ fontSize: "11px", fontWeight: "700", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 16px 0" }}>
            Payment Details
          </p>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e2e8f0" }}>
                <th style={{ textAlign: "left", padding: "10px 0", color: "#475569", fontWeight: "600", fontSize: "13px" }}>Description</th>
                <th style={{ textAlign: "right", padding: "10px 0", color: "#475569", fontWeight: "600", fontSize: "13px" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "14px 0" }}>
                  <p style={{ fontWeight: "500", margin: "0 0 3px 0" }}>Annual Rent</p>
                  <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>
                    Monthly breakdown: {formatNaira(monthlyRent)}/month
                  </p>
                </td>
                <td style={{ textAlign: "right", fontWeight: "500", padding: "14px 0" }}>
                  {formatNaira(data.annualRent || 0)}
                </td>
              </tr>
              {(data.previousDebt || 0) > 0 && (
                <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "14px 0", fontWeight: "500" }}>Previous Debt / Arrears</td>
                  <td style={{ textAlign: "right", padding: "14px 0", fontWeight: "500", color: "#dc2626" }}>
                    {formatNaira(data.previousDebt || 0)}
                  </td>
                </tr>
              )}
              <tr style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "14px 0", fontWeight: "700" }}>Total Expected</td>
                <td style={{ textAlign: "right", padding: "14px 0", fontWeight: "700" }}>
                  {formatNaira(totalExpected)}
                </td>
              </tr>
              <tr>
                <td style={{ padding: "14px 16px", fontWeight: "700", color: tealText, backgroundColor: tealLight, borderRadius: "8px 0 0 8px" }}>
                  Amount Paid
                </td>
                <td style={{ textAlign: "right", padding: "14px 16px", fontWeight: "700", color: tealText, backgroundColor: tealLight, fontSize: "20px", borderRadius: "0 8px 8px 0" }}>
                  {formatNaira(data.amountPaid || 0)}
                </td>
              </tr>
              <tr>
                <td style={{ padding: "14px 0", fontWeight: "500" }}>Balance Remaining</td>
                <td style={{ textAlign: "right", padding: "14px 0", fontWeight: "500", color: "#d97706" }}>
                  {formatNaira(balanceRemaining)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Rent Period & Method */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", marginBottom: "48px" }}>
          <div>
            <p style={{ fontSize: "11px", fontWeight: "700", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 8px 0" }}>
              Rent Period
            </p>
            <p style={{ fontWeight: "600", margin: "0 0 4px 0" }}>
              {data.rentStartDate ? format(parseISO(data.rentStartDate), "MMM dd, yyyy") : "---"}{" "}
              to{" "}
              {data.rentEndDate ? format(parseISO(data.rentEndDate), "MMM dd, yyyy") : "---"}
            </p>
            <p style={{ fontSize: "13px", color: "#64748b", margin: 0, textTransform: "capitalize" }}>
              Duration: {data.rentDuration || "---"}
            </p>
          </div>
          <div>
            <p style={{ fontSize: "11px", fontWeight: "700", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 8px 0" }}>
              Payment Info
            </p>
            <p style={{ fontWeight: "600", margin: "0 0 4px 0", textTransform: "capitalize" }}>
              Method: {data.paymentMethod || "---"}
            </p>
            <p style={{ fontSize: "13px", color: "#475569", margin: 0 }}>
              {data.purpose || "No description provided."}
            </p>
          </div>
        </div>

        {/* Signatures */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", borderTop: "1px solid #e2e8f0", paddingTop: "32px", marginTop: "16px" }}>
          <div>
            <div style={{ borderBottom: "1px solid #94a3b8", height: "40px", marginBottom: "8px" }}></div>
            <p style={{ textAlign: "center", fontWeight: "500", color: "#64748b", fontSize: "13px", margin: 0 }}>
              Landlord / Agent Signature &amp; Date
            </p>
          </div>
          <div>
            <div style={{ borderBottom: "1px solid #94a3b8", height: "40px", marginBottom: "8px" }}></div>
            <p style={{ textAlign: "center", fontWeight: "500", color: "#64748b", fontSize: "13px", margin: 0 }}>
              Tenant Signature &amp; Date
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: "40px", textAlign: "center", borderTop: "1px solid #f1f5f9", paddingTop: "24px" }}>
          <p style={{ fontSize: "13px", color: "#94a3b8", fontStyle: "italic", margin: "0 0 6px 0" }}>
            This receipt confirms payment received for the stated rent period.
          </p>
          <p style={{ fontSize: "11px", color: "#cbd5e1", margin: 0 }}>
            Powered by CodedDevs Technology LTD
          </p>
        </div>
      </div>
    );
  }
);

ReceiptPreview.displayName = "ReceiptPreview";
