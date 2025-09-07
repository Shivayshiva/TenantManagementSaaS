import { IntegrationsManagement } from "@/components/integrations-management"

export default function IntegrationsPage() {
  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col overflow-hidden">
        <IntegrationsManagement />
      </div>
    </div>
  )
}
