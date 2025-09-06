import { AuditLogs } from "@/components/audit-logs"

export default function AuditLogsPage() {
  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col overflow-hidden">
        <AuditLogs />
      </div>
    </div>
  )
}
