
import { Tool, ToolStatus, Loan, History } from './types';

export const MOCK_TOOLS: Tool[] = [
  { id: '1', name: 'Digital Caliper 150mm', category: 'Dimensi', serialNumber: 'DC-001-2023', status: ToolStatus.AVAILABLE, lastCalibrated: '2023-10-15', location: 'Rak A1' },
  { id: '2', name: 'Micrometer 0-25mm', category: 'Dimensi', serialNumber: 'MC-042-2023', status: ToolStatus.BORROWED, lastCalibrated: '2023-11-20', location: 'Meja Kerja 4' },
  { id: '3', name: 'Multimeter Digital Fluke', category: 'Kelistrikan', serialNumber: 'FL-992-2024', status: ToolStatus.AVAILABLE, lastCalibrated: '2024-01-05', location: 'Lemari B2' },
  { id: '4', name: 'Torque Wrench 1/2"', category: 'Mekanik', serialNumber: 'TW-105-2023', status: ToolStatus.BROKEN, lastCalibrated: '2023-08-12', location: 'Gudang Rusak' },
  { id: '5', name: 'Infrared Thermometer', category: 'Suhu', serialNumber: 'IT-201-2024', status: ToolStatus.AVAILABLE, lastCalibrated: '2024-02-14', location: 'Rak A2' },
  { id: '6', name: 'Pressure Gauge 0-10 Bar', category: 'Tekanan', serialNumber: 'PG-055-2023', status: ToolStatus.BORROWED, lastCalibrated: '2023-12-01', location: 'Workshop C' },
  { id: '7', name: 'Oscilloscope 100MHz', category: 'Kelistrikan', serialNumber: 'OS-881-2024', status: ToolStatus.AVAILABLE, lastCalibrated: '2024-03-20', location: 'Lab Elektronik' },
];

export const MOCK_LOANS: Loan[] = [
  { id: 'L1', toolId: '2', toolName: 'Micrometer 0-25mm', borrowerName: 'Budi Santoso', borrowDate: '2024-05-10', expectedReturnDate: '2024-05-15' },
  { id: 'L2', toolId: '6', toolName: 'Pressure Gauge 0-10 Bar', borrowerName: 'Siti Aminah', borrowDate: '2024-05-12', expectedReturnDate: '2024-05-17' },
];

export const MOCK_HISTORY: History[] = [
  { id: 'H1', toolId: '1', toolName: 'Digital Caliper 150mm', borrowerName: 'Andi Wijaya', returnDate: '2024-05-08', condition: 'Baik' },
  { id: 'H2', toolId: '3', toolName: 'Multimeter Digital Fluke', borrowerName: 'Andi Wijaya', returnDate: '2024-05-09', condition: 'Baik' },
  { id: 'H3', toolId: '4', toolName: 'Torque Wrench 1/2"', borrowerName: 'Budi Santoso', returnDate: '2024-04-20', condition: 'Perlu Perbaikan' },
];
