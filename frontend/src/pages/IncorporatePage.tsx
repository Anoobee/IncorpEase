import {useState, useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {Building2} from "lucide-react";
import Stepper from "../components/ui/Stepper";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import {Card, CardContent, CardHeader, CardTitle} from "../components/ui/Card";
import Loading from "../components/ui/Loading";
import {
  useCompany,
  useCreateCompany,
  useUpdateCompany,
} from "../hooks/useQueries";
import {INCORPORATION_STEPS} from "../constants";
import type {CreateCompanyInput} from "../types";

export default function IncorporatePage() {
  const {id} = useParams<{id: string}>();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateCompanyInput>({
    name: "",
    numberOfShareholders: 1,
    totalCapital: 0,
  });

  const {data: company, isLoading: isLoadingData} = useCompany(id);
  const createCompany = useCreateCompany();
  const updateCompany = useUpdateCompany();

  // Sync formData when company loads from server or reset when id changes
  useEffect(() => {
    if (id && company) {
      // eslint-disable-next-line
      setFormData({
        name: company.name,
        numberOfShareholders: company.numberOfShareholders,
        totalCapital: Number(company.totalCapital),
      });
    } else if (!id) {
      setFormData({
        name: "",
        numberOfShareholders: 1,
        totalCapital: 0,
      });
    }
    setError(null);
  }, [id, company]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value, type} = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      if (id) {
        await updateCompany.mutateAsync({id, data: formData});
        navigate(`/incorporate/${id}/shareholders`);
      } else {
        const company = await createCompany.mutateAsync(formData);
        navigate(`/incorporate/${company.id}/shareholders`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save company");
    }
  };

  const isLoading = createCompany.isPending || updateCompany.isPending;

  if (isLoadingData) {
    return <Loading />;
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-sky-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-10">
          <Stepper steps={INCORPORATION_STEPS} currentStep={1} />
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-500 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle>Company Information</CardTitle>
                <p className="text-sm text-gray-500 mt-0.5">
                  Enter your company details
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

              <Input
                id="name"
                name="name"
                label="Company Name"
                placeholder="Enter company name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <Input
                id="numberOfShareholders"
                name="numberOfShareholders"
                type="number"
                label="Number of Shareholders"
                placeholder="Enter number of shareholders"
                value={formData.numberOfShareholders}
                onChange={handleChange}
                min={1}
                max={100}
                required
              />

              <Input
                id="totalCapital"
                name="totalCapital"
                type="number"
                label="Total Capital ($)"
                placeholder="Enter total capital"
                value={formData.totalCapital || ""}
                onChange={handleChange}
                min={1}
                step="0.01"
                required
              />

              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  isLoading={isLoading}
                >
                  Continue to Shareholders
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
