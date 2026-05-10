export interface ReceiptData {
  id: string;
  createdAt: string;
  landlordName: string;
  landlordPhone: string;
  landlordEmail: string;
  propertyAddress: string;
  tenantName: string;
  tenantPhone: string;
  roomDescription: string;
  receiptNumber: string;
  paymentDate: string;
  paymentMethod: string;
  annualRent: number;
  amountPaid: number;
  previousDebt: number;
  rentStartDate: string;
  rentEndDate: string;
  rentDuration: string;
  purpose: string;
}
