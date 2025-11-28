import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Briefcase, Filter, Search, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";

interface Job {
  id: string;
  title: string;
  company_name: string;
  salary: string | null;
  qualification: string | null;
  experience: string | null;
  categories: { name: string } | null;
}

const DistrictJobs = () => {
  const { districtId } = useParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [districtName, setDistrictName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, [districtId]);

  useEffect(() => {
    applyFilters();
  }, [searchQuery, categoryFilter, jobs]);

  const loadData = async () => {
    if (!districtId) return;

    const { data: districtData } = await supabase
      .from("districts")
      .select("name, state")
      .eq("id", districtId)
      .single();

    if (districtData) {
      setDistrictName(`${districtData.name}, ${districtData.state}`);
    }

    const { data: categoriesData } = await supabase.from("categories").select("*");
    if (categoriesData) setCategories(categoriesData);

    const { data: jobsData } = await supabase
      .from("jobs")
      .select(`
        *,
        categories(name)
      `)
      .eq("district_id", districtId)
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (jobsData) {
      setJobs(jobsData as any);
      setFilteredJobs(jobsData as any);
    }
  };

  const applyFilters = () => {
    let filtered = [...jobs];

    if (searchQuery) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.company_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((job) => job.categories?.name === categoryFilter);
    }

    setFilteredJobs(filtered);
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-12 px-4">
        <div className="container max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-center flex items-center justify-center gap-2">
            <MapPin className="h-10 w-10 text-primary" />
            {districtName}
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            {filteredJobs.length} jobs available
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                className="pl-12 h-12 rounded-full shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[250px] h-12 rounded-full shadow-lg">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.name}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <Link key={job.id} to={`/job/${job.id}`}>
              <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer hover:border-primary border">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Briefcase className="h-8 w-8 text-primary" />
                    {job.salary && (
                      <span className="text-accent font-bold text-sm bg-accent/10 px-3 py-1 rounded-full">
                        {job.salary}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{job.title}</h3>
                  <p className="text-muted-foreground mb-3">{job.company_name}</p>
                  
                  {job.categories && (
                    <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {job.categories.name}
                    </span>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-20">
            <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-xl text-muted-foreground">No jobs found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DistrictJobs;
