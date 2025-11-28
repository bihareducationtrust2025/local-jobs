import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  DollarSign,
  GraduationCap,
  Calendar,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  Building2,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";

interface Job {
  id: string;
  title: string;
  company_name: string;
  salary: string | null;
  qualification: string | null;
  experience: string | null;
  description: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  whatsapp: string | null;
  address: string | null;
  job_type: string | null;
  timing: string | null;
  last_date: string | null;
  districts: { name: string; state: string } | null;
  categories: { name: string; icon: string } | null;
  created_at: string;
}

const JobDetails = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState<Job | null>(null);

  useEffect(() => {
    loadJob();
  }, [jobId]);

  const loadJob = async () => {
    if (!jobId) return;

    const { data } = await supabase
      .from("jobs")
      .select(`
        *,
        districts(name, state),
        categories(name, icon)
      `)
      .eq("id", jobId)
      .eq("is_active", true)
      .single();

    if (data) {
      setJob(data as any);
    }
  };

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-8 bg-soft-gray">
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-8 px-4">
        <div className="container max-w-4xl mx-auto">
          <Button variant="ghost" asChild className="mb-4">
            <Link to="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-4 py-8">
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-3xl mb-3">{job.title}</CardTitle>
                <div className="flex items-center gap-2 text-lg text-muted-foreground mb-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  <span>{job.company_name}</span>
                </div>
                {job.districts && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>
                      {job.districts.name}, {job.districts.state}
                    </span>
                  </div>
                )}
              </div>
              {job.categories && (
                <Badge className="text-base px-4 py-2">{job.categories.name}</Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {job.salary && (
                <div className="flex items-center gap-3 p-4 bg-accent/10 rounded-lg">
                  <DollarSign className="h-6 w-6 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Salary</p>
                    <p className="font-bold">{job.salary}</p>
                  </div>
                </div>
              )}

              {job.qualification && (
                <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Qualification</p>
                    <p className="font-bold">{job.qualification}</p>
                  </div>
                </div>
              )}

              {job.experience && (
                <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg">
                  <Briefcase className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-bold">{job.experience}</p>
                  </div>
                </div>
              )}

              {job.timing && (
                <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg">
                  <Clock className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Timing</p>
                    <p className="font-bold">{job.timing}</p>
                  </div>
                </div>
              )}
            </div>

            {job.description && (
              <div className="border-t pt-6">
                <h3 className="text-xl font-bold mb-3">Job Description</h3>
                <p className="text-muted-foreground whitespace-pre-line">{job.description}</p>
              </div>
            )}

            {job.address && (
              <div className="border-t pt-6">
                <h3 className="text-xl font-bold mb-3">Address</h3>
                <p className="text-muted-foreground">{job.address}</p>
              </div>
            )}

            {job.last_date && (
              <div className="border-t pt-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-5 w-5 text-destructive" />
                  <span>
                    Last Date to Apply: <strong>{new Date(job.last_date).toLocaleDateString()}</strong>
                  </span>
                </div>
              </div>
            )}

            <div className="border-t pt-6">
              <h3 className="text-xl font-bold mb-4">Contact Information</h3>
              <div className="flex flex-col gap-3">
                {job.contact_phone && (
                  <Button
                    asChild
                    size="lg"
                    className="w-full rounded-full bg-gradient-to-r from-primary to-primary/80"
                  >
                    <a href={`tel:${job.contact_phone}`}>
                      <Phone className="h-5 w-5 mr-2" />
                      Call: {job.contact_phone}
                    </a>
                  </Button>
                )}

                {job.whatsapp && (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full rounded-full border-2 hover:bg-green-50"
                  >
                    <a
                      href={`https://wa.me/${job.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5 mr-2 text-green-600" />
                      WhatsApp: {job.whatsapp}
                    </a>
                  </Button>
                )}

                {job.contact_email && (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full rounded-full border-2"
                  >
                    <a href={`mailto:${job.contact_email}`}>
                      <Mail className="h-5 w-5 mr-2" />
                      Email: {job.contact_email}
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default JobDetails;
