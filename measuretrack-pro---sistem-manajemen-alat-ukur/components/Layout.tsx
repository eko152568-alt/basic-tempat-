
import React from 'react';
import { 
  LayoutDashboard, 
  Wrench, 
  ArrowUpRight, 
  RotateCcw, 
  AlertTriangle,
  Menu,
  X,
  ShieldCheck
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'inventory', label: 'Daftar Alat', icon: <Wrench size={20} /> },
    { id: 'borrowed', label: 'Alat Dipinjam', icon: <ArrowUpRight size={20} /> },
    { id: 'history', label: 'Riwayat Kembali', icon: <RotateCcw size={20} /> },
    { id: 'broken', label: 'Alat Rusak', icon: <AlertTriangle size={20} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="text-blue-600" size={28} />
          <span className="font-bold text-xl text-slate-800">MeasureTrack</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 hidden md:flex items-center space-x-2 border-b">
          <ShieldCheck className="text-blue-600" size={32} />
          <span className="font-bold text-2xl text-slate-800 tracking-tight">MeasureTrack</span>
        </div>
        
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={currentView === item.id}
              onClick={() => {
                setView(item.id as ViewType);
                setIsSidebarOpen(false);
              }}
            />
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 w-full p-6 border-t bg-slate-50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
              AD
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Admin Bengkel</p>
              <p className="text-xs text-slate-500">Unit Produksi</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
