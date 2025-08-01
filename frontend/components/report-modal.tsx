"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"
import { ReportFormContent } from "./report-form-content" // Import the new content component

interface ReportModalProps {
  onClose: () => void
  onSubmit: (report: any) => void
}

export function ReportModal({ onClose, onSubmit }: ReportModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md rounded-lg max-h-[90vh] overflow-hidden bg-white text-locus-text-primary">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b border-gray-200">
          <CardTitle className="text-lg">Buat Laporan Baru</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4 text-locus-text-secondary" />
          </Button>
        </CardHeader>

        <CardContent className="overflow-y-auto max-h-[70vh] p-0">
          <ReportFormContent onSubmit={onSubmit} />
        </CardContent>
      </Card>
    </div>
  )
}
