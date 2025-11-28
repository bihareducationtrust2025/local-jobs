import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  Users,
  Plus,
  LogOut,
  TrendingUp,
  AlertCircle,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Stats {
  totalJobs: number;
  activeJobs: number;
  totalDistricts: number;
  totalCategories: number;
}

interface RecentJob {
  id: string;
  title: string;
  company_name: string;
  created_at: string;
  is_active: boolean;
  districts: { name: string } | null;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({
    totalJobs: 0,
    activeJobs: 0,
    totalDistricts: 0,
    totalCategories: 0,
  });
  const [recentJobs, setRecentJobs] = useState<RecentJob[]>([]);

  useEffect(() => {
    const isAdmin = localStorage.getItem("adminAuth");
    if (!isAdmin) {
      navigate("/admin");
      return;
    }
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    const { count: totalJobs } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true });

    const { count: activeJobs } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true);

    const { count: totalDistricts } = await supabase
      .from("districts")
      .select("*", { count: "exact", head: true });

    const { count: totalCategories } = await supabase
      .from("categories")
      .select("*", { count: "exact", head: true });

    const { data: jobsData } = await supabase
      .from("jobs")
      .select(`*, districts(name)`)
      .order("created_at", { ascending: false })
      .limit(5);

    setStats({
      totalJobs: totalJobs || 0,
      activeJobs: activeJobs || 0,
      totalDistricts: totalDistricts || 0,
      totalCategories: totalCategories || 0,
    });

    if (jobsData) setRecentJobs(jobsData as any);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    toast.success("Logged out successfully");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-soft-gray pb-20 md:pb-8">
      <div className="bg-gradient-to-r from-primary to-accent text-white py-8 px-4 shadow-lg">
        <div className="container max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <LayoutDashboard className="h-8 w-8" />
                Admin Dashboard
              </h1>
              <p className="text-white/90">Manage your job listings and districts</p>
            </div>
            <Button
              variant="outline"
              className="bg-white text-primary hover:bg-white/90"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-l-4 border-l-primary">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-primary">{stats.totalJobs}</div>
                <Briefcase className="h-10 w-10 text-primary/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-green-600">{stats.activeJobs}</div>
                <TrendingUp className="h-10 w-10 text-green-500/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-l-4 border-l-accent">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Districts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-accent">{stats.totalDistricts}</div>
                <MapPin className="h-10 w-10 text-accent/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-purple-600">{stats.totalCategories}</div>
                <Users className="h-10 w-10 text-purple-500/50" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Recent Jobs</span>
                <Button asChild size="sm" className="rounded-full">
                  <Link to="/admin/jobs/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New
                  </Link>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/80 transition">
                    <div className="flex-1">
                      <h4 className="font-semibold">{job.title}</h4>
                      <p className="text-sm text-muted-foreground">{job.company_name}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{job.districts?.name || "N/A"}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          job.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}
                      >
                        {job.is_active ? "Active" : "Inactive"}
                      </span>
                      <Button asChild variant="ghost" size="sm">
                        <Link to={`/admin/jobs/${job.id}`}>Edit</Link>
                      </Button>
                    </div>
                  </div>
                ))}

                {recentJobs.length === 0 && (
                  <div className="text-center py-10 text-muted-foreground">
                    <AlertCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No jobs yet. Create your first job!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild className="w-full justify-start rounded-full" variant="outline">
                <Link to="/admin/jobs">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Manage Jobs
                </Link>
              </Button>
              <Button asChild className="w-full justify-start rounded-full" variant="outline">
                <Link to="/admin/districts">
                  <MapPin className="h-4 w-4 mr-2" />
                  Manage Districts
                </Link>
              </Button>
              <Button asChild className="w-full justify-start rounded-full" variant="outline">
                <Link to="/admin/categories">
                  <Users className="h-4 w-4 mr-2" />
                  Manage Categories
                </Link>
              </Button>
              <Button asChild className="w-full justify-start rounded-full">
                <Link to="/">
                  View Website
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
