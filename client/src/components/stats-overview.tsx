import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Clock, Search, CheckCircle } from "lucide-react";

export default function StatsOverview() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/reports/stats"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-card p-6 animate-pulse">
            <div className="flex items-center">
              <div className="bg-gray-200 rounded-lg p-3 w-12 h-12"></div>
              <div className="ml-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-6 bg-gray-200 rounded w-12"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Reports",
      value: stats?.total || 0,
      icon: AlertTriangle,
      bgColor: "bg-primary bg-opacity-10",
      iconColor: "text-primary",
    },
    {
      title: "Pending",
      value: stats?.pending || 0,
      icon: Clock,
      bgColor: "bg-warning bg-opacity-10",
      iconColor: "text-warning",
    },
    {
      title: "In Review",
      value: stats?.inReview || 0,
      icon: Search,
      bgColor: "bg-blue-500 bg-opacity-10",
      iconColor: "text-blue-500",
    },
    {
      title: "Resolved",
      value: stats?.resolved || 0,
      icon: CheckCircle,
      bgColor: "bg-secondary bg-opacity-10",
      iconColor: "text-secondary",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-lg shadow-card p-6">
            <div className="flex items-center">
              <div className={`${stat.bgColor} rounded-lg p-3`}>
                <Icon className={`${stat.iconColor} w-6 h-6`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-semibold text-gray-900" data-testid={`stat-${stat.title.toLowerCase().replace(' ', '-')}`}>
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
