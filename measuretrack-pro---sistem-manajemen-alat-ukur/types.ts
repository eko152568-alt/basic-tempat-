
export enum ToolStatus {
  AVAILABLE = 'Tersedia',
  BORROWED = 'Dipinjam',
  BROKEN = 'Rusak',
  MAINTENANCE = 'Pemeliharaan'
}

export interface Tool {
  id: string;
  name: string;
  category: string;
  serialNumber: string;
  status: ToolStatus;
  lastCalibrated: string;
  location: string;
}

export interface Loan {
  id: string;
  toolId: string;
  toolName: string;
  borrowerName: string;
  borrowDate: string;
  expectedReturnDate: string;
}

export interface History {
  id: string;
  toolId: string;
  toolName: string;
  borrowerName: string;
  returnDate: string;
  condition: 'Baik' | 'Perlu Perbaikan';
}

export type ViewType = 'dashboard' | 'inventory' | 'borrowed' | 'history' | 'broken';
