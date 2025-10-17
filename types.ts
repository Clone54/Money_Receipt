export interface ExtraFee {
  description: string;
  amount: string;
}

export interface ReceiptData {
  name: string;
  idNumber: string;
  session: string;
  semester: string;
  fee: string;
  extraFees: ExtraFee[];
}
