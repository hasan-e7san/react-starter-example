import { Suspense, lazy, useEffect } from 'react';
import { Navigate, Outlet, useRoutes } from 'react-router-dom';
import { useApiService, RequiredAuth, useAuth } from 'izen-react-starter';

import { LayoutDashboardIcon, SettingsIcon } from 'lucide-react';
import { pageTitles } from '@/lib/constants/URLS';
import Sidebar from '@/components/shared/sidebar';

const HomePage = lazy(() => import('@/pages'));
const DashboardLayout = lazy(() =>
  import('izen-react-starter').then(m => ({ default: m.DashboardLayout }))
)
const SignInPage = lazy(() => import('@/pages/auth/signin'));
const DashboardPage = lazy(() => import('@/pages/home'));
const NotFound = lazy(() => import('@/pages/not-found'));

const sidebarProps = {
  navMain: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboardIcon },
  ],
  navSecondary: [
    { title: 'Settings', url: '/dashboard/preferences', icon: SettingsIcon },
  ],
  logoText: 'Izen Starter',
  logoHref: '/dashboard',
  onLogout: () => {
    console.log('Logout clicked');
  }
};

const headerProps = {
  pageTitles,
};
export default function AppRouter() {
  const apiService = useApiService();
  const auth = useAuth()

  useEffect(() => {
    apiService.setBaseURL("URL" as string);
    apiService.setRefreshTokenUrl('URL' as string);

  }, []);
  const routes = useRoutes([
    // 🔐 Protected dashboard
    {
      path: 'dashboard',
      element: <RequiredAuth />,
      children: [
        {
          element: (
            <Suspense fallback={<div>Loading...</div>}>
              <DashboardLayout
                className="rounded-2xl shadow-[0_15px_60px_rgba(0,0,0,0.25)] overflow-hidden m-8"
                sidebarProps={{ ...sidebarProps, user: auth.user as any }}
                headerProps={headerProps}
                useCustomSidebar={true}
                customSidebar={
                  <Sidebar
                    navItems={sidebarProps.navMain.map(item => ({
                      title: item.title,
                      url: item.url,
                      icon: item.icon,
                      label: item.title,
                    }))}
                    bottomItems={sidebarProps.navSecondary.map(item => ({
                      title: item.title,
                      url: item.url,
                      icon: item.icon,
                      label: item.title,
                    }))}
                  />
                }
                defaultOpen={true}
              >
                <Outlet />
              </DashboardLayout>
            </Suspense>
          ),
          children: [
            { index: true, element: <DashboardPage /> },
          ]
        }
      ]
    },

    // 🌍 Public routes
    {
      path: '/',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <HomePage />
        </Suspense>
      )
    },
    {
      path: 'login',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <SignInPage />
        </Suspense>
      )
    },
    {
      path: '404',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <NotFound />
        </Suspense>
      )
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />
    }
  ]);

  return routes;
}
