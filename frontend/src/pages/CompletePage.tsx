import {useState, useEffect} from "react";
import {useParams, useNavigate, Link} from "react-router-dom";
import {
  CheckCircle,
  FileCheck,
  Building2,
  Users,
  DollarSign,
  ArrowRight,
} from "lucide-react";
import Stepper from "../components/ui/Stepper";
import Button from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "../components/ui/Card";
import Loading from "../components/ui/Loading";
import {useCompany, useCompleteCompany} from "../hooks/useQueries";
import {INCORPORATION_STEPS} from "../constants";

export default function CompletePage() {
  const {id} = useParams<{id: string}>();
  const navigate = useNavigate();
  const [isCompleted, setIsCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {data: company, isLoading} = useCompany(id);
  const completeCompany = useCompleteCompany();

  useEffect(() => {
    if (company?.status === "COMPLETED") {
      // eslint-disable-next-line
      setIsCompleted(true);
    } else {
      setIsCompleted(false);
    }
    // Clear error when navigating to a different company
    setError(null);
  }, [id, company]);

  const handleComplete = async () => {
    if (!id) return;

    setError(null);

    try {
      await completeCompany.mutateAsync(id);
      setIsCompleted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to complete registration",
      );
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  if (isCompleted) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-sky-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Registration Complete!
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Congratulations! Your company "{company?.name}" has been
                successfully incorporated.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/">
                  <Button variant="outline">Return Home</Button>
                </Link>
                <Link to="/incorporate">
                  <Button>
                    Incorporate Another Company
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-sky-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-10">
          <Stepper steps={INCORPORATION_STEPS} currentStep={3} />
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-500 flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle>Review & Complete</CardTitle>
                <p className="text-sm text-gray-500 mt-0.5">
                  Review your information before submitting
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* Company Info */}
            <div className="p-4 bg-gray-50 rounded-lg border border-sky-100">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-sky-600" />
                <h4 className="font-medium text-gray-900">
                  Company Information
                </h4>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm text-gray-500">Company Name</dt>
                  <dd className="font-medium text-gray-900">{company?.name}</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Total Capital</dt>
                  <dd className="font-medium text-gray-900 flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    {Number(company?.totalCapital).toLocaleString()}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Shareholders */}
            <div className="p-4 bg-gray-50 rounded-lg border border-sky-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-sky-600" />
                  <h4 className="font-medium text-gray-900">Shareholders</h4>
                </div>
                <span className="text-sm text-sky-600 bg-white px-2 py-1 rounded">
                  {company?.shareholders?.length || 0} total
                </span>
              </div>
              <div className="space-y-3">
                {company?.shareholders?.map((shareholder, index) => (
                  <div
                    key={shareholder.id}
                    className="flex items-center justify-between p-3 bg-white rounded-lg border border-sky-100"
                  >
                    <div>
                      <p className="font-medium text-gray-900">
                        {shareholder.firstName} {shareholder.lastName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {shareholder.nationality}
                      </p>
                    </div>
                    <span className="text-xs text-sky-600 bg-sky-50 px-2 py-1 rounded">
                      #{index + 1}
                    </span>
                  </div>
                ))}
                {(!company?.shareholders ||
                  company.shareholders.length === 0) && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No shareholders added yet
                  </p>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <div className="w-full flex gap-4">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => navigate(`/incorporate/${id}/shareholders`)}
              >
                Back
              </Button>
              <Button
                className="flex-1"
                onClick={handleComplete}
                isLoading={completeCompany.isPending}
                disabled={
                  !company?.shareholders || company.shareholders.length === 0
                }
              >
                Complete Registration
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
