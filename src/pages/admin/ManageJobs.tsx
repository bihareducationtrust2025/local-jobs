import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Edit, Trash2, Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface Job {
  id: string;
  title: string;
  company_name: string;
  salary: string | null;
  is_active: boolean;
  districts: { name: string } | null;
  categories: { name: string } | null;
}

const ManageJobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const isAdmin = localStorage.getItem("adminAuth");
    if (!isAdmin) {
      navigate("/admin");
      return;
    }
    loadJobs();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = jobs.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.company_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredJobs(filtered);
    } else {
      setFilteredJobs(jobs);
    }
  }, [searchQuery, jobs]);

  const loadJobs = async () => {
    const { data } = await supabase
      .from("jobs")
      .select(`*, districts(name), categories(name)`)
      .order("created_at", { ascending: false });

    if (data) {
      setJobs(data as any);
      setFilteredJobs(data as any);
    }
  };

  const deleteJob = async (id: string) => {
    const { error } = await supabase.from("jobs").delete().eq("id", id);

    if (error) {
      toast.error("Failed to delete job");
    } else {
      toast.success("Job deleted successfully");
      loadJobs();
    }
  };

  return (
    <div className="min-h-screen bg-soft-gray pb-20 md:pb-8">
      <div className="bg-gradient-to-r from-primary to-accent text-white py-8 px-4">
        <div className="container max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <Button variant="ghost" asChild className="text-white hover:text-white/90 mb-4">
                <Link to="/admin/dashboard">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
              <h1 className="text-3xl font-bold mb-2">Manage Jobs</h1>
              <p className="text-white/90">{filteredJobs.length} total jobs</p>
            </div>
            <Button asChild className="bg-white text-primary hover:bg-white/90">
              <Link to="/admin/jobs/new">
                <Plus className="h-4 w-4 mr-2" />
                Add New Job
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search jobs..."
            className="pl-10 h-12 rounded-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="shadow-lg hover:shadow-xl transition">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant={job.is_active ? "default" : "secondary"}>
                    {job.is_active ? "Active" : "Inactive"}
                  </Badge>
                  <div className="flex gap-2">
                    <Button asChild variant="ghost" size="icon">
                      <Link to={`/admin/jobs/${job.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Job</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this job? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => deleteJob(job.id)} className="bg-destructive text-destructive-foreground">
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-2 line-clamp-2">{job.title}</h3>
                <p className="text-muted-foreground mb-3">{job.company_name}</p>

                <div className="space-y-2 text-sm">
                  {job.districts && (
                    <p className="text-muted-foreground">📍 {job.districts.name}</p>
                  )}
                  {job.categories && (
                    <p className="text-muted-foreground">💼 {job.categories.name}</p>
                  )}
                  {job.salary && (
                    <p className="font-semibold text-accent">💰 {job.salary}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No jobs found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;
