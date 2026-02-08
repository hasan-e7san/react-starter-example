import { AppProvider, RBACProvider } from 'izen-react-starter';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './routes';
import { rbacConfig } from './rbac/rbac.config';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider
        defaultTheme="light" showReactQueryDevtools={true} queryClientOptions={{
          defaultOptions: {
            queries: {
              retry: 1,
            },
          },
        }}>
        <RBACProvider config={rbacConfig}>

          <AppRouter />
        </RBACProvider>
      </AppProvider>
    </BrowserRouter>
  );
}
