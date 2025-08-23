import { Eye, MapPin } from "lucide-react";
import StatsOverview from "@/components/stats-overview";
import ReportForm from "@/components/report-form";
import ReportsTable from "@/components/reports-table";

export default function Dashboard() {
  return (
    <div className="bg-background-gray min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-lg p-2">
                <Eye className="text-white w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Ad-Vigil</h1>
                <p className="text-sm text-gray-500">Billboard Reporting System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                <i className="fas fa-user-circle mr-2"></i>
                City Official
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <StatsOverview />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Report Form */}
          <div className="lg:col-span-1">
            <ReportForm />
          </div>

          {/* Reports Table */}
          <div className="lg:col-span-2">
            <ReportsTable />
          </div>
        </div>
      </main>
    </div>
  );
}
