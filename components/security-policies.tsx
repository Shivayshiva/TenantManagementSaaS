"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Shield, Lock, Eye, AlertTriangle, Plus, X } from "lucide-react"

export function SecurityPolicies() {
  return (
    <div className="space-y-6">
      {/* Password Policy */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lock className="w-5 h-5" />
            <span>Password Policy</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="minLength">Minimum Length</Label>
              <Input id="minLength" type="number" defaultValue="8" min="6" max="32" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxLength">Maximum Length</Label>
              <Input id="maxLength" type="number" defaultValue="128" min="8" max="256" />
            </div>
          </div>

          <div className="space-y-4">
            <Label>Password Requirements</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Switch id="requireUppercase" defaultChecked />
                <Label htmlFor="requireUppercase">Require uppercase letters</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="requireLowercase" defaultChecked />
                <Label htmlFor="requireLowercase">Require lowercase letters</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="requireNumbers" defaultChecked />
                <Label htmlFor="requireNumbers">Require numbers</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="requireSpecial" defaultChecked />
                <Label htmlFor="requireSpecial">Require special characters</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="preventCommon" defaultChecked />
                <Label htmlFor="preventCommon">Prevent common passwords</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="preventReuse" defaultChecked />
                <Label htmlFor="preventReuse">Prevent password reuse</Label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
              <Input id="passwordExpiry" type="number" defaultValue="90" />
              <p className="text-xs text-muted-foreground">Set to 0 for no expiry</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="lockoutAttempts">Account Lockout After (attempts)</Label>
              <Input id="lockoutAttempts" type="number" defaultValue="5" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Two-Factor Authentication */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Two-Factor Authentication</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-2">
            <Switch id="enforce2FA" defaultChecked />
            <Label htmlFor="enforce2FA">Enforce 2FA for all users</Label>
          </div>

          <div className="space-y-4">
            <Label>Allowed 2FA Methods</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Switch id="totpApps" defaultChecked />
                <Label htmlFor="totpApps">TOTP Apps (Google Authenticator, Authy)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="smsCode" defaultChecked />
                <Label htmlFor="smsCode">SMS Code</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="emailCode" />
                <Label htmlFor="emailCode">Email Code</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="backupCodes" defaultChecked />
                <Label htmlFor="backupCodes">Backup Codes</Label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="gracePeriod">2FA Grace Period (days)</Label>
              <Input id="gracePeriod" type="number" defaultValue="7" />
              <p className="text-xs text-muted-foreground">Time before 2FA becomes mandatory</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="codeExpiry">Code Expiry (minutes)</Label>
              <Input id="codeExpiry" type="number" defaultValue="5" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* IP Whitelisting */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="w-5 h-5" />
            <span>IP Access Control</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-2">
            <Switch id="enableIPWhitelist" />
            <Label htmlFor="enableIPWhitelist">Enable IP whitelisting for admin access</Label>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Whitelisted IP Addresses</Label>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add IP Range
              </Button>
            </div>
            <div className="space-y-2">
              {[
                { ip: "192.168.1.0/24", description: "Office Network" },
                { ip: "10.0.0.0/8", description: "VPN Range" },
                { ip: "203.0.113.0/24", description: "Remote Office" },
              ].map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="font-mono text-sm">{entry.ip}</div>
                    <div className="text-xs text-muted-foreground">{entry.description}</div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <Label>Blocked IP Addresses</Label>
            <div className="flex flex-wrap gap-2">
              {["192.0.2.100", "198.51.100.50", "203.0.113.200"].map((ip) => (
                <Badge key={ip} variant="destructive" className="flex items-center space-x-1">
                  <span className="font-mono">{ip}</span>
                  <X className="w-3 h-3 cursor-pointer" />
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Session Management */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5" />
            <span>Session Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
              <Input id="sessionTimeout" type="number" defaultValue="30" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxSessions">Max Concurrent Sessions</Label>
              <Input id="maxSessions" type="number" defaultValue="3" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch id="forceLogout" defaultChecked />
              <Label htmlFor="forceLogout">Force logout on password change</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="rememberMe" defaultChecked />
              <Label htmlFor="rememberMe">Allow "Remember Me" option</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="logSessions" defaultChecked />
              <Label htmlFor="logSessions">Log all session activities</Label>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
