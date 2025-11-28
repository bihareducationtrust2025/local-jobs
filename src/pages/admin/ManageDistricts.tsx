import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Edit, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface District {
  id: string;
  name: string;
  state: string;
  is_active: boolean;
}

const ManageDistricts = () => {
  const navigate = useNavigate();
  const [districts, setDistricts] = useState<District[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDistrict, setEditingDistrict] = useState<District | null>(null);
  const [formData, setFormData] = useState({ name: "", state: "", is_active: true });

  useEffect(() => {
    const isAdmin = localStorage.getItem("adminAuth");
    if (!isAdmin) {
      navigate("/admin");
      return;
    }
    loadDistricts();
  }, []);

  const loadDistricts = async () => {
    const { data } = await supabase.from("districts").select("*").order("name");
    if (data) setDistricts(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingDistrict) {
        const { error } = await supabase.from("districts").update(formData).eq("id", editingDistrict.id);
        if (error) throw error;
        toast.success("District updated successfully!");
      } else {
        const { error } = await supabase.from("districts").insert([formData]);
        if (error) throw error;
        toast.success("District added successfully!");
      }
      setIsDialogOpen(false);
      setEditingDistrict(null);
      setFormData({ name: "", state: "", is_active: true });
      loadDistricts();
    } catch (error: any) {
      toast.error(error.message || "Failed to save district");
    }
  };

  const deleteDistrict = async (id: string) => {
    if (!confirm("Are you sure you want to delete this district?")) return;

    const { error } = await supabase.from("districts").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete district");
    } else {
      toast.success("District deleted successfully");
      loadDistricts();
    }
  };

  const openEditDialog = (district: District) => {
    setEditingDistrict(district);
    setFormData({ name: district.name, state: district.state, is_active: district.is_active });
    setIsDialogOpen(true);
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
              <h1 className="text-3xl font-bold mb-2">Manage Districts</h1>
              <p className="text-white/90">{districts.length} total districts</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  className="bg-white text-primary hover:bg-white/90"
                  onClick={() => {
                    setEditingDistrict(null);
                    setFormData({ name: "", state: "", is_active: true });
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add District
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingDistrict ? "Edit District" : "Add New District"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">District Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="is_active"
                      checked={formData.is_active}
                      onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                    />
                    <Label htmlFor="is_active">Active</Label>
                  </div>
                  <Button type="submit" className="w-full rounded-full">
                    {editingDistrict ? "Update" : "Create"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {districts.map((district) => (
            <Card key={district.id} className="shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant={district.is_active ? "default" : "secondary"}>
                    {district.is_active ? "Active" : "Inactive"}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEditDialog(district)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => deleteDistrict(district.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-1">{district.name}</h3>
                <p className="text-muted-foreground">{district.state}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageDistricts;
