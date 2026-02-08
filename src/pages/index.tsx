export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="w-full rounded-2xl border border-border bg-card p-4 text-sm h-fit">
          <h2 className="mb-3 text-md font-semibold uppercase tracking-wide text-muted-foreground">
            izen-react-starter


          </h2>
          <nav className="flex flex-col gap-2 text-md">
            <a href="#installation-guide text-md" className="rounded-lg px-2 py-1 text-left hover:bg-muted">
              Installation guide
            </a>
            <a href="/login" className="text-md rounded-lg px-2 py-1 text-left hover:bg-muted">
              Login page
            </a>
          </nav>
        </aside>

        <div className="flex flex-1 flex-col gap-8">
          <header id="installation-guide" className="text-left">
            <h1 className="font-heading mt-2 text-3xl font-bold">Installation Guide</h1>
            <p className="mt-2 text-base text-muted-foreground">
              Install the izen-react-starter library and wire it into your app with minimal setup for providers, RBAC, Tailwind, routing, and this page.
            </p>
          </header>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="mb-5 rounded-xl bg-muted/60 p-4 text-sm">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange-500">
            Required peer dependencies
          </div>
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            <li>react ^18.2.0</li>
            <li>react-dom ^18.2.0</li>
            <li>react-router-dom &gt;=6.4 &lt;8</li>
            <li>tailwindcss ^3.4.0 or ^4.0.0</li>
            <li>lucide-react ^0.562.0</li>
          </ul>
        </div>

        <h2 className="mb-4 text-lg font-bold">Install steps</h2>
        <ol className="space-y-5 text-base">
          <li className="rounded-xl bg-muted/60 p-4">
            <div className="text-sm font-semibold text-muted-foreground">Step 1</div>
            <div className="mt-1 text-lg font-bold">Install the library</div>
            <p className="mt-2 text-muted-foreground">
              Add izen-react-starter and its Tailwind peer dependency to your existing React project.
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-background p-3 text-sm text-foreground">
{`npm install izen-react-starter `}
            </pre>
          </li>
          <li className="rounded-xl bg-muted/60 p-4">
            <div className="text-sm font-semibold text-muted-foreground">Step 2</div>
            <div className="mt-1 text-lg font-bold">Install dependencies</div>
            <p className="mt-2 text-muted-foreground">If you prefer another manager, use the equivalent add command.</p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-background p-3 text-sm text-foreground">
{`# example
yarn add izen-react-starter tailwindcss`}
            </pre>
          </li>
        </ol>
      </section>

      <section className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div>
          <div className="text-sm font-semibold text-muted-foreground">App entry</div>
          <h2 className="text-lg font-bold">src/App.tsx</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`import { AppProvider, RBACProvider } from 'izen-react-starter';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './routes';
import { rbacConfig } from './rbac/rbac.config';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <RBACProvider config={rbacConfig}>
          <AppRouter />
        </RBACProvider>
      </AppProvider>
    </BrowserRouter>
  );
}`}
          </pre>
        </div>

        <div>
          <div className="text-sm font-semibold text-muted-foreground">RBAC config</div>
          <h2 className="text-lg font-bold">src/rbac/rbac.config.ts</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`import { CommonActions, RBACConfig } from 'izen-react-starter';

const AppActions = {
  ...CommonActions,
  Import: 'import',
} as const;

export const rbacConfig: RBACConfig = {
  roles: ['admin', 'user', 'guest'],
  resources: ['dashboard', 'auth', 'posts'],
  publicResources: ['auth'],
  rules: {
    admin: {
      [AppActions.Manage]: { can: 'all' },
      [AppActions.Import]: { can: 'all' },
    },
    user: {
      [AppActions.Read]: { can: ['dashboard', 'posts'] },
    },
    guest: {
      [AppActions.Create]: { can: ['auth'] },
    },
  },
};`}
          </pre>
        </div>

        <div>
          <p className="text-lg font-semibold text-red-500">
            Note: values in <code>resources</code> and <code>publicResources</code> are used as
            prefixes for API endpoints. For example, an endpoint like <code>/auth</code> will be
            checked against the <code>'auth'</code> resource to determine if the user has access.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold text-muted-foreground">Tailwind config</div>
          <h2 className="text-lg font-bold">tailwind.config.js</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`/// tailwind.config.js
import { tailwindConfig } from 'izen-react-starter';

export default {
  ...tailwindConfig,
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/izen-react-starter/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      // Add your custom theme extensions here
    },
  },
  plugins: [],
}`}
          </pre>
        </div>

        <div>
          <div className="text-sm font-semibold text-muted-foreground">App router</div>
          <h2 className="text-lg font-bold">src/routes/index.tsx</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`import { Suspense, lazy, useEffect } from 'react';
import { Navigate, Outlet, useRoutes } from 'react-router-dom';
import { useApiService, RequiredAuth, useAuth } from 'izen-react-starter';

import { LayoutDashboardIcon, SettingsIcon, UsersIcon } from 'lucide-react';
import { pageTitles } from '@/lib/constants/URLS';
import Sidebar from '@/components/shared/sidebar';

const HomePage = lazy(() => import('@/pages'));
const DashboardLayout = lazy(() =>
  import('izen-react-starter').then(m => ({ default: m.DashboardLayout }))
);
const SignInPage = lazy(() => import('@/pages/auth/signin'));
const DashboardPage = lazy(() => import('@/pages/home'));
const PreferencesPage = lazy(() => import('@/pages/home/preferences'));
const NotFound = lazy(() => import('@/pages/not-found'));
const UsersPage = lazy(() => import('@/pages/users'));

const sidebarProps = {
  navMain: [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboardIcon },
    { title: 'Users', url: '/dashboard/users', icon: UsersIcon },
  ],
  navSecondary: [
    { title: 'Settings', url: '/dashboard/preferences', icon: SettingsIcon },
  ],
  logoText: 'Izen Starter',
  logoHref: '/dashboard',
  onLogout: () => {
    console.log('Logout clicked');
  },
};

const headerProps = {
  pageTitles,
};

export default function AppRouter() {
  const apiService = useApiService();
  const auth = useAuth();

  useEffect(() => {
    apiService.setBaseURL('<API_BASE_URL>');
    apiService.setRefreshTokenUrl('<API_REFRESH_URL>');
  }, []);

  const routes = useRoutes([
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
                      href: item.url,
                      icon: item.icon,
                      label: item.title,
                    }))}
                    bottomItems={sidebarProps.navSecondary.map(item => ({
                      title: item.title,
                      href: item.url,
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
            { path: 'users', element: <UsersPage /> },
          ],
        },
      ],
    },
    {
      path: '/',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <HomePage />
        </Suspense>
      ),
    },
    {
      path: 'login',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <SignInPage />
        </Suspense>
      ),
    },
    {
      path: '404',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <NotFound />
        </Suspense>
      ),
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);

  return routes;
}`}
          </pre>
        </div>

        <div>
          <div className="text-sm font-semibold text-muted-foreground">Sidebar component</div>
          <h2 className="text-lg font-bold">src/components/shared/sidebar.tsx</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`import DashboardNav from './dashboard-nav';
import { Link } from 'react-router-dom';

export default function Sidebar({ navItems, bottomItems }: { navItems: any[], bottomItems: any[] }) {
  return (
    <aside className="hidden h-screen w-64 flex-col  overflow-y-auto overflow-x-hidden rounded-tr-[90px] border-r bg-primary py-8 pl-5 dark:bg-background lg:flex">
      <Link to="/" className="text-3xl font-bold text-black">
      Izen React Starter
      </Link>
      <div className="mt-6 flex flex-1 flex-col justify-between">
        <DashboardNav items={navItems} bottomItems={bottomItems} />
      </div>
    </aside>
  );
}`}
          </pre>
        </div>

        <div>
          <div className="text-sm font-semibold text-muted-foreground">Dashboard navigation</div>
          <h2 className="text-lg font-bold">src/components/shared/dashboard-nav.tsx</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`import { cn } from '@/lib/utils';
import { Dispatch, SetStateAction } from 'react';
import { NavLink } from 'react-router-dom';

type DashboardNavItemProps = {
  item: {icon: any, url: string, title: string};
  setOpen?: Dispatch<SetStateAction<boolean>>;
};

const DashboardNavItem = ({ item, setOpen }: DashboardNavItemProps) => {
  return (
    <div
      className="space-y-3"
      key={item.url}
      onClickCapture={() => {
        if (setOpen) {
          setOpen(false);
        }
      }}
    >
      <NavLink
        className={({ isActive }) =>
          cn(
            'flex transform items-center rounded-full px-3 py-2 transition-colors duration-300 hover:bg-gray-50 hover:text-gray-500 hover:dark:text-black ',
            isActive && 'bg-gray-50 text-black dark:text-white'
          )
        }
        to={item.url}
        end
      >
        <item.icon className="h-5 w-5" aria-hidden="true" />
        <span className="mx-2 text-sm font-medium">{item.title}</span>
      </NavLink>
    </div>
  );
};

export default function DashboardNav({ items, setOpen ,bottomItems}: 
  { items: {icon: any, url: string, title: string}[],bottomItems: {icon: any, url: string, title: string}[], setOpen?: Dispatch<SetStateAction<boolean>> }) {
  if (!items?.length) {
    return null;
  }

  return (
    <nav className="-mx-3 space-y-6 flex flex-col h-full">
      <div className="flex-1">
        {items.map((item) => (
          <DashboardNavItem key={item.title} item={item} setOpen={setOpen} />
        ))}
      </div>
      {bottomItems && bottomItems.length > 0 && (
        <div className="space-y-3 border-t border-gray-200 pt-3 dark:border-gray-800">
          {bottomItems.map((item) => (
            <DashboardNavItem key={item.title} item={item} setOpen={setOpen} />
          ))}
        </div>
      )}
    </nav>
  );
}`}
          </pre>
        </div>

        <div>
          <div className="text-sm font-semibold text-muted-foreground">This page</div>
          <h2 className="text-lg font-bold">src/pages/index.tsx</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// Installation guide content lives here.
// Update steps or snippets as the project evolves.`}
          </pre>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-bold">Notes</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Replace any placeholders with your own values when you copy these snippets.</li>
          <li>Keep secrets and API endpoints in environment variables instead of hardcoding them.</li>
          <li>Extend RBAC roles, resources, and rules as your app grows.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-bold">Run your app</h2>
        <ol className="space-y-5 text-base">
          <li className="rounded-xl bg-muted/60 p-4">
            <div className="text-sm font-semibold text-muted-foreground">Step 3</div>
            <div className="mt-1 text-lg font-bold">Run the dev server</div>
            <p className="mt-2 text-muted-foreground">After adding the required setup above, start Vite.</p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-background p-3 text-sm text-foreground">
{`npm run dev`}
            </pre>
          </li>
          <li className="rounded-xl bg-muted/60 p-4">
            <div className="text-sm font-semibold text-muted-foreground">Step 4</div>
            <div className="mt-1 text-lg font-bold">Open in browser</div>
            <p className="mt-2 text-muted-foreground">Visit the dev server (default Vite port is 5173) to verify everything works.</p>
          </li>
        </ol>
      </section>
        </div>
      </div>
    </main>
  );
}
