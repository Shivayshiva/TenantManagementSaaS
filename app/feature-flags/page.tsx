import { FeatureFlags } from "@/components/feature-flags"

export default function FeatureFlagsPage() {
  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col overflow-hidden">
        <FeatureFlags />
      </div>
    </div>
  )
}
