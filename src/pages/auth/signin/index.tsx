import UserAuthForm from './components/user-auth-form';
import {  Home_URL } from '@/lib/constants/Constants';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth, useRouter } from 'izen-react-starter';

export default function SignInPage() {
  const auth = useAuth();
  const location = useLocation();
  const router = useRouter();
  
  // Dummy test credentials
  const dummyUser = {
    id: "123",
    email: "test@example.com",
    name: "Test User",
    password: "password123",
    role: "admin"
  };
  
  useEffect(()=>{
    if(auth.user)
      router.replace(location.state?.from || Home_URL)
  },[])


  // Handle dummy verification - accepts any code and completes login
  const handleDummyVerify = () => {
    auth.setAuthData(dummyUser, { 
      access_token: "dummy_access_token_" + Date.now(), 
      refresh_token: "dummy_refresh_token_" + Date.now()
    });
    window.location.href = '/dashboard';
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col gap-8 md:flex-row">
        {/* Left Sidebar */}
        <aside className="w-full md:w-80 rounded-2xl border border-border bg-card p-4 text-sm h-fit">
          <h2 className="mb-3 text-md font-semibold uppercase tracking-wide text-muted-foreground">
            Authentication
          </h2>
          <nav className="flex flex-col gap-2 text-md">
            <a href="#signin-form" className="rounded-lg px-2 py-1 text-left hover:bg-muted">
              Sign In Form
            </a>
            <a href="#api-flow" className="rounded-lg px-2 py-1 text-left hover:bg-muted">
              API Flow
            </a>
            <a href="#implementation" className="rounded-lg px-2 py-1 text-left hover:bg-muted">
              Implementation
            </a>
            <a href="/" className="rounded-lg px-2 py-1 text-left hover:bg-muted">
              Back to Home
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex flex-1 flex-col gap-8">
          {/* Form Section - FIRST */}
          <section id="signin-form" className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-col space-y-2 text-center mb-6">
              <h1 className="text-3xl font-bold">Sign in to your account</h1>
              <p className="text-muted-foreground">Enter your credentials to continue</p>
              <p className="text-xs text-orange-500 mt-2">💡 Test with any email and password</p>
            </div>

            <div className="max-w-md mx-auto">
             <div>
                <UserAuthForm />
                <button
                  onClick={handleDummyVerify}
                  className="mt-4 w-full rounded bg-primary px-4 py-2 text-black hover:bg-primary/90"
                >
                  Submit (Dummy)
                </button>
                <p className="text-xs text-orange-500 mt-2">Click Submit to go to dashboard</p>
              </div>
              
            </div>
          </section>

          
          {/* API Flow Section */}
          <section className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div>
              <div className="text-sm font-semibold text-muted-foreground">Backend API Flow</div>
              <h2 className="text-lg font-bold">Signin Process</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// Step 1: Initial Login
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "user": { 
    "id": "123",
    "email": "user@example.com",
    "name": "User Name",
    "role": "admin"
  },
  "access_token": "jwt_token",
  "refresh_token": "refresh_token"
}`}
              </pre>
            </div>
          </section>

          {/* Implementation Section */}
          <section id="implementation" className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div>
              <div className="text-sm font-semibold text-muted-foreground">Validation Schemas</div>
              <h2 className="text-lg font-bold">Zod Schema Definitions</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// src/lib/validation/zodSchema.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email().min(1, { message: "Email is required" }),
  password: z.string().min(6, { message: "password is too short" }),
});

export const loginVerifySchema = z.object({
  email: z.string().email().min(1, { message: "Email is required" }),
  code: z.string().min(6, { message: "code is too short" }),
});`}
              </pre>
            </div>

            <div>
              <div className="text-sm font-semibold text-muted-foreground">Form Components</div>
              <h2 className="text-lg font-bold">UserAuthForm</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// src/pages/auth/signin/components/user-auth-form.tsx
import { InputField } from "izen-react-starter";
import { UserCircleIcon } from "lucide-react";

export default function UserAuthForm() {
  return (
    <div className="gap-4">
      <div className="col-md-12 col-lg-12">
        <InputField
          title="Email"
          name="email" 
          type="text"
          placeholder="email@email.com"
          icon={<UserCircleIcon />} 
        />
      </div>
      <div className="col-md-12 col-lg-12">
        <InputField
          title="Password"
          name="password" 
          type="password"
          placeholder="Password"
          icon={<UserCircleIcon />} 
        />
      </div>
    </div>
  )
}

`}
              </pre>
            </div>

            <div>
              <div className="text-sm font-semibold text-muted-foreground">Main Component</div>
              <h2 className="text-lg font-bold">SignInPage Implementation</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// src/pages/auth/signin/index.tsx
import { FormLayout, useAuth, useRouter } from 'izen-react-starter';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { loginSchema, loginVerifySchema } from '@/lib/validation/zodSchema';
import UserAuthForm from './components/user-auth-form';
import VerifyForm from './components/verify-form';

export default function SignInPage() {
  const auth = useAuth();
  const location = useLocation();
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    if(auth.user)
      router.replace(location.state?.from || Home_URL)
  }, [])

  return (
    <div>
      {/* Step 1: Initial Login */}
      {!loggedIn ? (
        <FormLayout 
          url='/auth/login'
          validationSchema={loginSchema}
          onSave={() => setLoggedIn(true)}
        >
          <UserAuthForm />
        </FormLayout>
      ) : (
        /* Step 2: Verify Code */
        <FormLayout 
          url='/auth/login-verify'
          validationSchema={loginVerifySchema}
          onSave={(data) => {
            auth.setAuthData(
              data.user, 
              { 
                access_token: data.access_token,
                refresh_token: data.refresh_token
              }
            );
            window.location.href = '/dashboard';
          }}
        >
          <VerifyForm />
        </FormLayout>
      )}
    </div>
  )
}`}
              </pre>
            </div>
          </section>

          {/* Notes Section */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-bold">Authentication Notes</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>Two-step verification is required for security</li>
              <li>Verification codes are sent to your registered email</li>
              <li>Tokens are stored securely in auth context</li>
              <li>Access and refresh tokens enable persistent sessions</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
