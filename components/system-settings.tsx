"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GlobalConfiguration } from "@/components/global-configuration"
import { SecurityPolicies } from "@/components/security-policies"
import { CommunicationSettings } from "@/components/communication-settings"
import { StorageSettings } from "@/components/storage-settings"
import { OnboardingTemplates } from "@/components/onboarding-templates"
import { Save, RefreshCw, AlertTriangle } from "lucide-react"

export function SystemSettings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Settings</h1>
          <p className="text-muted-foreground">Configure global platform settings and policies</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Save className="w-4 h-4 mr-2" />
            Save All Changes
          </Button>
        </div>
      </div>

      {/* Warning Banner */}
      <Card className="bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-yellow-800 dark:text-yellow-200">Important Notice</h3>
              <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                Changes to system settings will affect all tenants on the platform. Please review carefully before
                saving.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings Tabs */}
      <Tabs defaultValue="global" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="global">Global Config</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="storage">Storage</TabsTrigger>
          <TabsTrigger value="onboarding">Onboarding</TabsTrigger>
        </TabsList>

        <TabsContent value="global">
          <GlobalConfiguration />
        </TabsContent>

        <TabsContent value="security">
          <SecurityPolicies />
        </TabsContent>

        <TabsContent value="communication">
          <CommunicationSettings />
        </TabsContent>

        <TabsContent value="storage">
          <StorageSettings />
        </TabsContent>

        <TabsContent value="onboarding">
          <OnboardingTemplates />
        </TabsContent>
      </Tabs>
    </div>
  )
}
