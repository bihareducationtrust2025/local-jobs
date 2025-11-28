import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { MobileNav } from "./components/MobileNav";
import Home from "./pages/Home";
import Districts from "./pages/Districts";
import DistrictJobs from "./pages/DistrictJobs";
import JobDetails from "./pages/JobDetails";
import AllJobs from "./pages/AllJobs";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageJobs from "./pages/admin/ManageJobs";
import JobForm from "./pages/admin/JobForm";
import ManageDistricts from "./pages/admin/ManageDistricts";
import ManageCategories from "./pages/admin/ManageCategories";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/districts" element={<Districts />} />
              <Route path="/district/:districtId" element={<DistrictJobs />} />
              <Route path="/job/:jobId" element={<JobDetails />} />
              <Route path="/jobs" element={<AllJobs />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/jobs" element={<ManageJobs />} />
              <Route path="/admin/jobs/new" element={<JobForm />} />
              <Route path="/admin/jobs/:jobId" element={<JobForm />} />
              <Route path="/admin/districts" element={<ManageDistricts />} />
              <Route path="/admin/categories" element={<ManageCategories />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <MobileNav />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
