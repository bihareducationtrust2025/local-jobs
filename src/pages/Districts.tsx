import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

interface District {
  id: string;
  name: string;
  state: string;
}

const Districts = () => {
  const [districts, setDistricts] = useState<District[]>([]);
  const [filteredDistricts, setFilteredDistricts] = useState<District[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadDistricts();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = districts.filter(
        (d) =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.state.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredDistricts(filtered);
    } else {
      setFilteredDistricts(districts);
    }
  }, [searchQuery, districts]);

  const loadDistricts = async () => {
    const { data } = await supabase
      .from("districts")
      .select("*")
      .eq("is_active", true)
      .order("name");

    if (data) {
      setDistricts(data);
      setFilteredDistricts(data);
    }
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-12 px-4">
        <div className="container max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center">Browse All Districts</h1>
          <p className="text-center text-muted-foreground mb-8">
            Select your district to find local job opportunities
          </p>

          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search district or state..."
              className="pl-12 h-12 rounded-full shadow-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredDistricts.map((district) => (
            <Link key={district.id} to={`/district/${district.id}`}>
              <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer hover:border-primary border-2">
                <CardContent className="p-6 text-center">
                  <MapPin className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-bold text-lg mb-1">{district.name}</h3>
                  <p className="text-sm text-muted-foreground">{district.state}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredDistricts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No districts found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Districts;
