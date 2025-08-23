import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Search, List, MapPin, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Report } from "@shared/schema";
import StatusUpdateModal from "./status-update-modal";

export default function ReportsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: reports = [], isLoading } = useQuery({
    queryKey: statusFilter === "all" ? ["/api/reports"] : ["/api/reports/status", statusFilter],
  });

  const { data: searchResults = [] } = useQuery({
    queryKey: ["/api/reports/search", { q: searchQuery }],
    enabled: searchQuery.length > 0,
  });

  const deleteReportMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/reports/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reports/stats"] });
      toast({
        title: "Success",
        description: "Report deleted successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const displayedReports = searchQuery.length > 0 ? searchResults : reports;

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", icon: "⏰" },
      in_review: { color: "bg-blue-100 text-blue-800", icon: "🔍" },
      resolved: { color: "bg-green-100 text-green-800", icon: "✅" },
      dismissed: { color: "bg-gray-100 text-gray-800", icon: "❌" },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    
    return (
      <Badge className={`${config.color} inline-flex items-center`}>
        <span className="mr-1">{config.icon}</span>
        {status.replace('_', ' ').charAt(0).toUpperCase() + status.replace('_', ' ').slice(1)}
      </Badge>
    );
  };

  const handleStatusUpdate = (report: Report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-card">
        {/* Table Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                <List className="text-primary mr-2 w-5 h-5 inline" />
                Billboard Reports
              </h2>
              <p className="text-sm text-gray-600 mt-1">Manage and track all reported unauthorized billboards</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search reports..."
                  className="pl-10 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
                <Search className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            {[
              { key: "all", label: "All Reports" },
              { key: "pending", label: "Pending" },
              { key: "in_review", label: "In Review" },
              { key: "resolved", label: "Resolved" },
            ].map((filter) => (
              <Button
                key={filter.key}
                variant={statusFilter === filter.key ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(filter.key)}
                data-testid={`filter-${filter.key}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Report Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {displayedReports.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="text-gray-500">
                      <List className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No reports found</p>
                      <p className="text-sm">
                        {searchQuery ? "Try adjusting your search terms" : "No billboard reports have been submitted yet"}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                displayedReports.map((report: Report) => (
                  <tr key={report.id} className="hover:bg-gray-50" data-testid={`row-report-${report.id}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-start">
                        <div className="bg-red-100 rounded-lg p-2 mr-3">
                          <i className="fas fa-bullhorn text-red-600"></i>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900" data-testid={`text-description-${report.id}`}>
                            {report.description}
                          </p>
                          <p className="text-xs text-gray-500">Report #{report.id.slice(-8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center mb-1">
                          <MapPin className="text-gray-400 mr-1 w-3 h-3" />
                          <span data-testid={`text-latitude-${report.id}`}>{report.latitude}</span>,
                          <span className="ml-1" data-testid={`text-longitude-${report.id}`}>{report.longitude}</span>
                        </div>
                        <button className="text-xs text-primary hover:text-blue-700 underline">
                          View on Map
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div data-testid={`status-${report.id}`}>
                        {getStatusBadge(report.status)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500" data-testid={`text-date-${report.id}`}>
                      {format(new Date(report.createdAt), "MMM dd, yyyy")}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleStatusUpdate(report)}
                          title="Update Status"
                          data-testid={`button-edit-${report.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteReportMutation.mutate(report.id)}
                          title="Delete Report"
                          data-testid={`button-delete-${report.id}`}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination placeholder */}
        {displayedReports.length > 0 && (
          <div className="bg-white px-6 py-3 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-700">
              Showing <span className="font-medium">1</span> to <span className="font-medium">{displayedReports.length}</span> of{" "}
              <span className="font-medium">{displayedReports.length}</span> results
            </div>
          </div>
        )}
      </div>

      <StatusUpdateModal
        report={selectedReport}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedReport(null);
        }}
      />
    </>
  );
}
