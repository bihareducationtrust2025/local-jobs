import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Briefcase, Building2, Store, Clock, MapPin, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

interface District {
  id: string;
  name: string;
  state: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
}

interface Job {
  id: string;
  title: string;
  company_name: string;
  salary: string;
  districts: { name: string; state: string };
  categories: { name: string };
}

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [districts, setDistricts] = useState<District[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [recentJobs, setRecentJobs] = useState<Job[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data: districtsData } = await supabase
      .from("districts")
      .select("*")
      .eq("is_active", true)
      .order("name");

    const { data: categoriesData } = await supabase
      .from("categories")
      .select("*")
      .order("name");

    const { data: jobsData } = await supabase
      .from("jobs")
      .select(`
        *,
        districts(name, state),
        categories(name)
      `)
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(6);

    if (districtsData) setDistricts(districtsData);
    if (categoriesData) setCategories(categoriesData);
    if (jobsData) setRecentJobs(jobsData as any);
  };

  const categoryIcons: Record<string, any> = {
    "Government Jobs": Building2,
    "Private Jobs": Briefcase,
    "Shop Jobs": Store,
    "Office Jobs": Building2,
    "Part-Time Jobs": Clock,
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background py-20 px-4">
        <div className="container max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Find Jobs in Your District
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover local job opportunities tailored to your location. Start your career journey today!
          </p>

          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search job title or district..."
              className="pl-12 h-14 text-lg rounded-full shadow-lg border-2 focus:border-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-soft-gray">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((category) => {
              const Icon = categoryIcons[category.name] || Briefcase;
              return (
                <Link key={category.id} to={`/jobs?category=${category.id}`}>
                  <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer border-2 hover:border-primary">
                    <CardContent className="p-6 text-center">
                      <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-semibold text-sm">{category.name}</h3>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Districts Grid */}
      <section className="py-16 px-4">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-2">
            <MapPin className="h-8 w-8 text-primary" />
            Select Your District
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {districts.slice(0, 12).map((district) => (
              <Link key={district.id} to={`/district/${district.id}`}>
                <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer hover:border-primary border-2">
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-lg">{district.name}</h3>
                    <p className="text-sm text-muted-foreground">{district.state}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild size="lg" className="rounded-full">
              <Link to="/districts">View All Districts</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Jobs */}
      <section className="py-16 px-4 bg-soft-gray">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-2">
            <TrendingUp className="h-8 w-8 text-accent" />
            Recently Added Jobs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentJobs.map((job) => (
              <Link key={job.id} to={`/job/${job.id}`}>
                <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer hover:border-primary border">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2 line-clamp-1">{job.title}</h3>
                    <p className="text-muted-foreground mb-2">{job.company_name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{job.districts?.name}, {job.districts?.state}</span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-sm font-semibold text-accent">{job.categories?.name}</span>
                      {job.salary && (
                        <span className="text-sm font-bold text-primary">{job.salary}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
