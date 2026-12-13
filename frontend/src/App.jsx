import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { HelmetProvider } from "react-helmet-async"
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import SeoHead from '@/components/SeoHead'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { CartProvider } from '@/lib/CartContext';
import { ContactFormProvider } from '@/lib/ContactFormContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import CourseLearning from './pages/CourseLearning';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Checkout from './pages/Checkout';
import RequireAdmin from './lib/RequireAdmin';
import AdminLayout from './components/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminCoursesPage from './pages/admin/AdminCoursesPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminEnrollmentsPage from './pages/admin/AdminEnrollmentsPage';
import AdminPaymentsPage from './pages/admin/AdminPaymentsPage';
import AdminSalesPage from './pages/admin/AdminSalesPage';
import AdminTicketsPage from './pages/admin/AdminTicketsPage';
import AdminCapstoneReviewsPage from './pages/admin/AdminCapstoneReviewsPage';
import AdminLeadsPage from './pages/admin/AdminLeadsPage';
import AdminTrackingPage from './pages/admin/AdminTrackingPage';
import AdminLiveClassesPage from './pages/admin/AdminLiveClassesPage';
import AdminPasswordPage from './pages/admin/AdminPasswordPage';
import BlogPost from './pages/BlogPost';
import CourseVideos from './pages/CourseVideos';
import BundleDetail from './pages/BundleDetail';
import InternshipDetail from './pages/InternshipDetail';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

/** Protected route wrapper: requires valid JWT (see `api.auth.me()` in AuthContext). */
const RequireAuth = ({ children }) => {
  const location = useLocation();
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#020817]">
        <div className="w-8 h-8 border-4 border-slate-600 border-t-violet-500 rounded-full animate-spin" aria-label="Loading" />
      </div>
    );
  }
  if (authError?.type === 'user_not_registered') {
    return <UserNotRegisteredError />;
  }
  if (!isAuthenticated) {
    const next = encodeURIComponent(`${location.pathname}${location.search || ''}`);
    const adminArea =
      location.pathname.startsWith("/admin") && location.pathname !== "/admin/login";
    const loginPath = adminArea ? "/admin/login" : "/login";
    const signupHint = location.pathname === "/Checkout" && !adminArea ? "&mode=signup" : "";
    return <Navigate to={`${loginPath}?next=${next}${signupHint}`} replace />;
  }
  return children;
};

const AuthenticatedApp = () => {
  return (
    <>
      <SeoHead />
      <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages)
        .filter(([path]) => path !== "Home")
        .map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/Home" element={<Navigate to="/" replace />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/index.htm" element={<Navigate to="/" replace />} />
      <Route
        path="/Bundles/:slug"
        element={
          <LayoutWrapper currentPageName="Bundles">
            <BundleDetail />
          </LayoutWrapper>
        }
      />
      <Route
        path="/Internships/:slug"
        element={
          <LayoutWrapper currentPageName="Internships">
            <InternshipDetail />
          </LayoutWrapper>
        }
      />
      <Route
        path="/Blog/:slug/videos"
        element={
          <LayoutWrapper currentPageName="Blog">
            <CourseVideos />
          </LayoutWrapper>
        }
      />
      <Route
        path="/Blog/:slug"
        element={
          <LayoutWrapper currentPageName="Blog">
            <BlogPost />
          </LayoutWrapper>
        }
      />
      <Route path="/CourseLearning" element={<RequireAuth><CourseLearning /></RequireAuth>} />
      <Route path="/Dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
      <Route path="/dashboard" element={<Navigate to="/Dashboard" replace />} />
      <Route path="/dashbord" element={<Navigate to="/Dashboard" replace />} />
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="enrollments" element={<AdminEnrollmentsPage />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="sales" element={<AdminSalesPage />} />
        <Route path="tickets" element={<AdminTicketsPage />} />
        <Route path="capstone-reviews" element={<AdminCapstoneReviewsPage />} />
        <Route path="live-classes" element={<AdminLiveClassesPage />} />
        <Route path="leads" element={<AdminLeadsPage />} />
        <Route path="tracking" element={<AdminTrackingPage />} />
        <Route path="courses" element={<AdminCoursesPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="password" element={<AdminPasswordPage />} />
      </Route>
      <Route
        path="/Checkout"
        element={
          <RequireAuth>
            <LayoutWrapper currentPageName="Checkout">
              <Checkout />
            </LayoutWrapper>
          </RequireAuth>
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
    </>
  );
};


function App() {

  return (
    <HelmetProvider>
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <CartProvider>
          <ContactFormProvider>
          <Router
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <NavigationTracker />
            <AuthenticatedApp />
          </Router>
          <Toaster />
          </ContactFormProvider>
        </CartProvider>
      </QueryClientProvider>
    </AuthProvider>
    </HelmetProvider>
  )
}

export default App