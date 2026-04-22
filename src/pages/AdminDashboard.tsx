import { motion } from 'motion/react';
import { LayoutDashboard, Users, Coffee, PieChart, Settings, LogOut, TrendingUp, Package } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { name: 'Toplam Satış', value: '₺12,450', change: '+12%', icon: TrendingUp },
    { name: 'Yeni Üyeler', value: '48', change: '+5%', icon: Users },
    { name: 'Aktif Siparişler', value: '12', change: '-2%', icon: Package },
    { name: 'Popüler Ürün', value: 'İmza Latte', change: 'Sabit', icon: Coffee },
  ];

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-ozcan-green text-white hidden lg:flex flex-col">
        <div className="p-8">
          <h1 className="text-xl font-bold uppercase tracking-tight">Admin Paneli</h1>
          <p className="text-white/50 text-xs mt-1">Özcan Cafe Yönetim</p>
        </div>
        
        <nav className="flex-grow px-4 space-y-2">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
          <SidebarItem icon={Coffee} label="Ürün Yönetimi" />
          <SidebarItem icon={Users} label="Müşteriler" />
          <SidebarItem icon={PieChart} label="Raporlar" />
          <SidebarItem icon={Settings} label="Ayarlar" />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Çıkış Yap</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-ozcan-green uppercase">Genel Bakış</h2>
            <p className="text-gray-500">Bugün Özcan Cafe'de neler oluyor?</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-bold text-ozcan-green">Admin Kullanıcı</p>
              <p className="text-xs text-gray-500">Yönetici</p>
            </div>
            <div className="w-12 h-12 bg-ozcan-light-green rounded-full flex items-center justify-center text-ozcan-green font-bold">
              A
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-ozcan-light-green/30 text-ozcan-green rounded-xl flex items-center justify-center">
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.name}</p>
                <div className="flex items-end gap-2 text-2xl font-extrabold text-ozcan-green">
                  {stat.value}
                  <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Activity / Table Mock */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-ozcan-green uppercase tracking-tight">Son Siparişler</h3>
            <button className="text-xs font-bold text-ozcan-green hover:underline">Tümünü Gör</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] font-bold uppercase text-gray-400 tracking-widest">
                <tr>
                  <th className="px-6 py-4">Sipariş ID</th>
                  <th className="px-6 py-4">Müşteri</th>
                  <th className="px-6 py-4">Ürün</th>
                  <th className="px-6 py-4">Tutar</th>
                  <th className="px-6 py-4">Durum</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <OrderRow id="#12540" user="Tuğba Öztuğ" product="Signature Latte" amount="₺95" status="Tamamlandı" />
                <OrderRow id="#12541" user="Ahmet Yılmaz" product="Belçika Pastası" amount="₺120" status="Hazırlanıyor" />
                <OrderRow id="#12542" user="Mehmet Can" product="Cold Brew" amount="₺85" status="İptal Edildi" />
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${active ? 'bg-white/10 text-ozcan-light-green' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
      <Icon size={20} />
      <span>{label}</span>
    </a>
  );
}

function OrderRow({ id, user, product, amount, status }: any) {
  const statusColors: any = {
    'Tamamlandı': 'bg-green-100 text-green-700',
    'Hazırlanıyor': 'bg-blue-100 text-blue-700',
    'İptal Edildi': 'bg-red-100 text-red-700',
  };

  return (
    <tr className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 font-mono font-bold text-ozcan-green">{id}</td>
      <td className="px-6 py-4 font-medium text-gray-700">{user}</td>
      <td className="px-6 py-4 text-gray-500">{product}</td>
      <td className="px-6 py-4 font-bold text-ozcan-green">{amount}</td>
      <td className="px-6 py-4">
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${statusColors[status]}`}>
          {status}
        </span>
      </td>
    </tr>
  );
}
