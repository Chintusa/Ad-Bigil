import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Report } from "@shared/schema";

interface StatusUpdateModalProps {
  report: Report | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function StatusUpdateModal({ report, isOpen, onClose }: StatusUpdateModalProps) {
  const [newStatus, setNewStatus] = useState<string>("");
  const [note, setNote] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateStatusMutation = useMutation({
    mutationFn: async (data: { status: string; note?: string }) => {
      if (!report) throw new Error("No report selected");
      const response = await apiRequest("PUT", `/api/reports/${report.id}`, {
        status: data.status,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reports/stats"] });
      toast({
        title: "Success",
        description: "Report status updated successfully!",
      });
      onClose();
      setNewStatus("");
      setNote("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update report status. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (!newStatus) {
      toast({
        title: "Error",
        description: "Please select a new status.",
        variant: "destructive",
      });
      return;
    }

    updateStatusMutation.mutate({ status: newStatus, note });
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", icon: "⏰" },
      in_review: { color: "bg-blue-100 text-blue-800", icon: "🔍" },
      resolved: { color: "bg-green-100 text-green-800", icon: "✅" },
      dismissed: { color: "bg-gray-100 text-gray-800", icon: "❌" },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <span className="mr-1">{config.icon}</span>
        {status.replace('_', ' ').charAt(0).toUpperCase() + status.replace('_', ' ').slice(1)}
      </span>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Report Status</DialogTitle>
        </DialogHeader>
        
        {report && (
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Current Status</Label>
              <div className="flex items-center space-x-2">
                {getStatusBadge(report.status)}
              </div>
            </div>

            <div>
              <Label htmlFor="newStatus" className="text-sm font-medium text-gray-700 mb-2 block">
                New Status
              </Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger data-testid="select-status">
                  <SelectValue placeholder="Select new status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_review">In Review</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="dismissed">Dismissed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="statusNote" className="text-sm font-medium text-gray-700 mb-2 block">
                Notes (Optional)
              </Label>
              <Textarea
                id="statusNote"
                rows={3}
                className="resize-none"
                placeholder="Add any notes about this status change..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                data-testid="textarea-notes"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={onClose} data-testid="button-cancel">
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={updateStatusMutation.isPending}
                data-testid="button-update"
              >
                {updateStatusMutation.isPending ? "Updating..." : "Update Status"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
