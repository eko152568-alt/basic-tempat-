
import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  AlertOctagon, 
  Sparkles,
  Search,
  Filter,
  Plus,
  ArrowRight
} from 'lucide-react';
import Layout from './components/Layout';
import StatCard from './components/StatCard';
import { Tool, Loan, History, ToolStatus, ViewType } from './types';
import { MOCK_TOOLS, MOCK_LOANS, MOCK_HISTORY } from './constants';
import { getInventoryInsights } from './services/geminiService';

// --- Sub-components for Views ---

const Dashboard: React.FC<{ 
  tools: Tool[], 
  loans: Loan[], 
  history: History[], 
  insights: string,
  isLoadingInsights: boolean 
}> = ({ tools, loans, history, insights, isLoadingInsights }) => {
  const stats = [
    { title: 'Total Alat', value: tools.length, icon: <Package size={24} className="text-blue-600" />, color: 'bg-blue-50' },
    { title: 'Alat Dipinjam', value: loans.length, icon: <Clock size={24} className="text-amber-600" />, color: 'bg-amber-50' },
    { title: 'Status Baik', value: tools.filter(t => t.status === ToolStatus.AVAILABLE).length, icon: <CheckCircle size={24} className="text-emerald-600" />, color: 'bg-emerald-50' },
    { title: 'Alat Rusak', value: tools.filter(t => t.status === ToolStatus.BROKEN).length, icon: <AlertOctagon size={24} className="text-rose-600" />, color: 'bg-rose-50' },
  ];

  const chartData = [
    { name: 'Jan', borrow: 12 },
    { name: 'Feb', borrow: 19 },
    { name: 'Mar', borrow: 15 },
    { name: 'Apr', borrow: 22 },
    { name: 'Mei', borrow: 18 },
  ];

  const pieData = [
    { name: 'Tersedia', value: tools.filter(t => t.status === ToolStatus.AVAILABLE).length, color: '#10b981' },
    { name: 'Dipinjam', value: loans.length, color: '#f59e0b' },
    { name: 'Rusak', value: tools.filter(t => t.status === ToolStatus.BROKEN).length, color: '#ef4444' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Selamat Datang Kembali</h1>
          <p className="text-slate-500">Berikut adalah ringkasan operasional inventaris hari ini.</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
          <Plus size={18} />
          <span>Tambah Alat</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} title={stat.title} value={stat.value} icon={stat.icon} colorClass={stat.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Aktivitas Peminjaman</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="borrow" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <h3 className="text-lg font-bold text-slate-800 mb-6 self-start">Kondisi Inventaris</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full mt-4 space-y-2">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: d.color}}></div>
                  <span className="text-slate-600">{d.name}</span>
                </div>
                <span className="font-bold text-slate-800">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles size={20} className="text-blue-200" />
            <h3 className="text-lg font-bold tracking-tight">Analisis AI MeasureTrack</h3>
          </div>
          {isLoadingInsights ? (
            <div className="flex items-center space-x-2 text-blue-100">
              <div className="animate-pulse h-4 w-4 bg-blue-200 rounded-full"></div>
              <p>Menganalisis data terbaru...</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="prose prose-sm prose-invert max-w-none">
                {insights.split('\n').map((line, i) => (
                   <p key={i} className="text-blue-50 leading-relaxed">{line}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ToolTable: React.FC<{ 
  tools: Tool[], 
  title: string, 
  subtitle: string,
  onAction?: (tool: Tool) => void 
}> = ({ tools, title, subtitle, onAction }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = tools.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Cari alat..."
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100">
            <Filter size={18} />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Nama Alat</th>
              <th className="px-6 py-4">Serial Number</th>
              <th className="px-6 py-4">Kategori</th>
              <th className="px-6 py-4">Lokasi</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((tool) => (
              <tr key={tool.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">{tool.name}</td>
                <td className="px-6 py-4 text-slate-600 text-sm">{tool.serialNumber}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded">
                    {tool.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600 text-sm">{tool.location}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    tool.status === ToolStatus.AVAILABLE ? 'bg-emerald-100 text-emerald-700' :
                    tool.status === ToolStatus.BORROWED ? 'bg-amber-100 text-amber-700' :
                    'bg-rose-100 text-rose-700'
                  }`}>
                    {tool.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => onAction?.(tool)}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center space-x-1"
                  >
                    <span>Detail</span>
                    <ArrowRight size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <Package className="mx-auto text-slate-200 mb-4" size={48} />
            <p className="text-slate-500">Tidak ada alat ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
};

const LoansTable: React.FC<{ loans: Loan[] }> = ({ loans }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
    <div className="p-6 border-b border-slate-50">
      <h2 className="text-xl font-bold text-slate-800">Alat Sedang Dipinjam</h2>
      <p className="text-sm text-slate-500">Daftar alat yang masih berada di tangan peminjam.</p>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
          <tr>
            <th className="px-6 py-4">Peminjam</th>
            <th className="px-6 py-4">Nama Alat</th>
            <th className="px-6 py-4">Tgl Pinjam</th>
            <th className="px-6 py-4">Estimasi Kembali</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {loans.map((loan) => (
            <tr key={loan.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                    {loan.borrowerName.charAt(0)}
                  </div>
                  <span className="font-medium text-slate-800">{loan.borrowerName}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-slate-600">{loan.toolName}</td>
              <td className="px-6 py-4 text-slate-600 text-sm">{loan.borrowDate}</td>
              <td className="px-6 py-4 text-slate-600 text-sm font-semibold">{loan.expectedReturnDate}</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">Aktif</span>
              </td>
              <td className="px-6 py-4 text-blue-600 font-medium text-sm cursor-pointer hover:underline">
                Terima Kembali
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const HistoryTable: React.FC<{ history: History[] }> = ({ history }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
    <div className="p-6 border-b border-slate-50">
      <h2 className="text-xl font-bold text-slate-800">Riwayat Pengembalian</h2>
      <p className="text-sm text-slate-500">Log aktivitas pengembalian alat ukur.</p>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
          <tr>
            <th className="px-6 py-4">Nama Peminjam</th>
            <th className="px-6 py-4">Alat Dikembalikan</th>
            <th className="px-6 py-4">Tgl Kembali</th>
            <th className="px-6 py-4">Kondisi Akhir</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {history.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-800">{item.borrowerName}</td>
              <td className="px-6 py-4 text-slate-600">{item.toolName}</td>
              <td className="px-6 py-4 text-slate-600 text-sm">{item.returnDate}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  item.condition === 'Baik' ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'
                }`}>
                  {item.condition.toUpperCase()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [tools] = useState<Tool[]>(MOCK_TOOLS);
  const [loans] = useState<Loan[]>(MOCK_LOANS);
  const [history] = useState<History[]>(MOCK_HISTORY);
  const [aiInsights, setAiInsights] = useState<string>('');
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoadingInsights(true);
      const insights = await getInventoryInsights(tools, loans, history);
      setAiInsights(insights);
      setIsLoadingInsights(false);
    };

    fetchInsights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard tools={tools} loans={loans} history={history} insights={aiInsights} isLoadingInsights={isLoadingInsights} />;
      case 'inventory':
        return <ToolTable tools={tools} title="Daftar Semua Alat" subtitle="Status inventaris alat ukur secara lengkap." />;
      case 'borrowed':
        return <LoansTable loans={loans} />;
      case 'history':
        return <HistoryTable history={history} />;
      case 'broken':
        return <ToolTable tools={tools.filter(t => t.status === ToolStatus.BROKEN)} title="Daftar Alat Rusak" subtitle="Alat yang membutuhkan perbaikan atau penggantian." />;
      default:
        return <Dashboard tools={tools} loans={loans} history={history} insights={aiInsights} isLoadingInsights={isLoadingInsights} />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
