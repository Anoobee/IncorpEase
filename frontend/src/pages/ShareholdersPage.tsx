import {useState, useEffect} from "react";
import {useParams, useNavigate} from "react-router-dom";
import {Users} from "lucide-react";
import Stepper from "../components/ui/Stepper";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import {Card, CardContent, CardHeader, CardTitle} from "../components/ui/Card";
import Loading from "../components/ui/Loading";
import {useCompany, useAddShareholders} from "../hooks/useQueries";
import {INCORPORATION_STEPS} from "../constants";
import type {ShareholderInput} from "../types";

const EMPTY_SHAREHOLDER: ShareholderInput = {
  firstName: "",
  lastName: "",
  nationality: "",
};

export default function ShareholdersPage() {
  const {id} = useParams<{id: string}>();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [shareholders, setShareholders] = useState<ShareholderInput[]>([
    {...EMPTY_SHAREHOLDER},
  ]);

  const {data: company, isLoading} = useCompany(id);
  const addShareholders = useAddShareholders();

  // Sync shareholders when company loads from server
  useEffect(() => {
    if (id && company) {
      if (company.shareholders && company.shareholders.length > 0) {
        const existingShareholders = company.shareholders.map((s) => ({
          firstName: s.firstName,
          lastName: s.lastName,
          nationality: s.nationality,
        }));

        // Adjust shareholders array to match the updated numberOfShareholders
        const targetCount = company.numberOfShareholders;
        if (existingShareholders.length < targetCount) {
          const additionalShareholders = Array.from(
            {length: targetCount - existingShareholders.length},
            () => ({...EMPTY_SHAREHOLDER}),
          );
          // eslint-disable-next-line
          setShareholders([...existingShareholders, ...additionalShareholders]);
        } else if (existingShareholders.length > targetCount) {
          // Remove excess shareholders if count decreased
          setShareholders(existingShareholders.slice(0, targetCount));
        } else {
          setShareholders(existingShareholders);
        }
      } else {
        const initialShareholders = Array.from(
          {length: company.numberOfShareholders},
          () => ({...EMPTY_SHAREHOLDER}),
        );
        setShareholders(initialShareholders);
      }
    } else if (!id) {
      // Reset to default if no ID
      setShareholders([{...EMPTY_SHAREHOLDER}]);
    }
    // Clear error when navigating to a different company
    setError(null);
  }, [id, company]);

  const handleShareholderChange = (
    index: number,
    field: keyof ShareholderInput,
    value: string,
  ) => {
    setShareholders((prev) => {
      const updated = [...prev];
      updated[index] = {...updated[index], [field]: value};
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    setError(null);

    try {
      await addShareholders.mutateAsync({id, data: {shareholders}});
      navigate(`/incorporate/${id}/complete`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to add shareholders",
      );
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-sky-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-10">
          <Stepper steps={INCORPORATION_STEPS} currentStep={2} />
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-sky-500 flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle>Shareholders</CardTitle>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Add details for each shareholder
                  </p>
                </div>
              </div>
              <span className="text-sm text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
                {shareholders.length} shareholder
                {shareholders.length > 1 ? "s" : ""}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

              {shareholders.map((shareholder, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900">
                      Shareholder {index + 1}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      id={`firstName-${index}`}
                      label="First Name"
                      placeholder="Enter first name"
                      value={shareholder.firstName}
                      onChange={(e) =>
                        handleShareholderChange(
                          index,
                          "firstName",
                          e.target.value,
                        )
                      }
                      required
                    />
                    <Input
                      id={`lastName-${index}`}
                      label="Last Name"
                      placeholder="Enter last name"
                      value={shareholder.lastName}
                      onChange={(e) =>
                        handleShareholderChange(
                          index,
                          "lastName",
                          e.target.value,
                        )
                      }
                      required
                    />
                  </div>

                  <Input
                    id={`nationality-${index}`}
                    label="Nationality"
                    placeholder="Enter nationality"
                    value={shareholder.nationality}
                    onChange={(e) =>
                      handleShareholderChange(
                        index,
                        "nationality",
                        e.target.value,
                      )
                    }
                    required
                  />
                </div>
              ))}

              <div className="pt-4 flex gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => navigate(`/incorporate/${id}`)}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                  isLoading={addShareholders.isPending}
                >
                  Continue to Review
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
