import {useParams, Link} from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Users,
  DollarSign,
  Calendar,
  CheckCircle,
  Clock,
  User,
  Globe,
} from "lucide-react";
import {Card, CardContent, CardHeader, CardTitle} from "../components/ui/Card";
import Loading from "../components/ui/Loading";
import Button from "../components/ui/Button";
import {useAdminCompany} from "../hooks/useQueries";
import {formatDate} from "../utils/helpers";

export default function AdminCompanyDetailPage() {
  const {id} = useParams<{id: string}>();
  const {data: company, isLoading, error} = useAdminCompany(id);

  if (isLoading) {
    return <Loading />;
  }

  if (error || !company) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-sky-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">
            {error instanceof Error ? error.message : "Company not found"}
          </p>
          <Link to="/admin">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-sky-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Company Header */}
        <Card className="mb-6">
          <CardContent className="py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-sky-500 flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {company.name}
                  </h1>
                  <p className="text-gray-500 text-sm">
                    Company ID: {company.id}
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium ${
                  company.status === "COMPLETED"
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {company.status === "COMPLETED" ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4" />
                )}
                {company.status}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Company Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Financial Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm text-gray-500">Total Capital</dt>
                  <dd className="text-xl font-semibold text-gray-900">
                    ${Number(company.totalCapital).toLocaleString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">
                    Number of Shareholders
                  </dt>
                  <dd className="text-xl font-semibold text-gray-900">
                    {company.numberOfShareholders}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm text-gray-500">Created</dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {formatDate(company.createdAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Last Updated</dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {formatDate(company.updatedAt)}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>

        {/* Shareholders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Shareholders
              </CardTitle>
              <span className="text-sm text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
                {company.shareholders?.length || 0} total
              </span>
            </div>
          </CardHeader>
          <CardContent>
            {company.shareholders && company.shareholders.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {company.shareholders.map((shareholder, index) => (
                  <div
                    key={shareholder.id}
                    className="p-4 bg-sky-50 rounded-lg border border-sky-100"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                          <User className="w-5 h-5 text-sky-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {shareholder.firstName} {shareholder.lastName}
                          </p>
                          <div className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
                            <Globe className="w-3.5 h-3.5" />
                            {shareholder.nationality}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-sky-600 bg-white px-2 py-1 rounded border border-sky-100">
                        #{index + 1}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No shareholders registered
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
