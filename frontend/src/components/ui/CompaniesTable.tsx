import {Link} from "react-router-dom";
import {
  Building2,
  Users,
  Calendar,
  Eye,
  CheckCircle,
  Clock,
} from "lucide-react";
import type {Company} from "../../types";
import {formatDate} from "../../utils/helpers";
import Button from "./Button";

interface CompaniesTableProps {
  companies: Company[];
}

export default function CompaniesTable({companies}: CompaniesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-sky-50 border-b border-sky-100">
          <tr>
            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Company
            </th>
            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Shareholders
            </th>
            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Capital
            </th>
            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created
            </th>
            <th className="text-right px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-sky-100">
          {companies.map((company) => (
            <tr
              key={company.id}
              className="hover:bg-sky-50/50 transition-colors"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-sky-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-sky-500" />
                  </div>
                  <span className="font-medium text-gray-900">
                    {company.name}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1.5 text-gray-600">
                  <Users className="w-4 h-4" />
                  {company.numberOfShareholders}
                </div>
              </td>
              <td className="px-6 py-4 text-gray-600">
                ${Number(company.totalCapital).toLocaleString()}
              </td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                    company.status === "COMPLETED"
                      ? "bg-sky-100 text-sky-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {company.status === "COMPLETED" ? (
                    <CheckCircle className="w-3 h-3" />
                  ) : (
                    <Clock className="w-3 h-3" />
                  )}
                  {company.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  {formatDate(company.createdAt)}
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <Link to={`/admin/companies/${company.id}`}>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
