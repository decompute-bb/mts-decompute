import { Outlet } from 'react-router-dom';
import TopBar from '../components/TopBar';
import SidebarNav from '../components/SidebarNav';
import ImpersonationBanner from '../components/ImpersonationBanner';

export default function MainLayout() {
  return (
    <div className="h-screen flex flex-col">
      <TopBar />
      <ImpersonationBanner />
      <div className="flex-1 flex overflow-hidden">
        <SidebarNav />
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
