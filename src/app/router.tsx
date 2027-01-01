import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/app-layout";
import { AuthGuard } from "@/components/auth-guard";
import RouteErrorPage from "@/pages/route-error";

// Route-level code splitting: only the layout shell and the error page load
// eagerly; each page ships as its own chunk (see the Suspense boundary in
// AppLayout around <Outlet />).
const AboutPage = lazy(() => import("@/pages/about"));
const DashboardPage = lazy(() => import("@/pages/dashboard"));
const HomePage = lazy(() => import("@/pages/home"));
const LoginPage = lazy(() => import("@/pages/login"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "login", element: <LoginPage /> },
      {
        path: "dashboard",
        element: (
          <AuthGuard>
            <DashboardPage />
          </AuthGuard>
        ),
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
