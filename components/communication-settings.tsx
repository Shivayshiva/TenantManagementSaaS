"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, MessageSquare, Bell, Send } from "lucide-react"

export function CommunicationSettings() {
  return (
    <div className="space-y-6">
      {/* Email Provider Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="w-5 h-5" />
            <span>Email Provider</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="emailProvider">Email Service Provider</Label>
            <Select defaultValue="sendgrid">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sendgrid">SendGrid</SelectItem>
                <SelectItem value="mailgun">Mailgun</SelectItem>
                <SelectItem value="ses">Amazon SES</SelectItem>
                <SelectItem value="postmark">Postmark</SelectItem>
                <SelectItem value="smtp">Custom SMTP</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fromEmail">Default From Email</Label>
              <Input id="fromEmail" type="email" defaultValue="noreply@shopsaas.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fromName">Default From Name</Label>
              <Input id="fromName" defaultValue="ShopSaaS Platform" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="replyTo">Reply-To Email</Label>
              <Input id="replyTo" type="email" defaultValue="support@shopsaas.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dailyLimit">Daily Email Limit</Label>
              <Input id="dailyLimit" type="number" defaultValue="10000" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="trackOpens" defaultChecked />
            <Label htmlFor="trackOpens">Track email opens</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="trackClicks" defaultChecked />
            <Label htmlFor="trackClicks">Track email clicks</Label>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <div className="font-medium text-foreground">Connection Status</div>
              <div className="text-sm text-muted-foreground">Last tested: 2 hours ago</div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Connected</Badge>
              <Button variant="outline" size="sm">
                Test Connection
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SMS Provider Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5" />
            <span>SMS Provider</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="smsProvider">SMS Service Provider</Label>
            <Select defaultValue="twilio">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="twilio">Twilio</SelectItem>
                <SelectItem value="nexmo">Vonage (Nexmo)</SelectItem>
                <SelectItem value="aws-sns">AWS SNS</SelectItem>
                <SelectItem value="messagebird">MessageBird</SelectItem>
                <SelectItem value="plivo">Plivo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="smsFrom">Default From Number</Label>
              <Input id="smsFrom" defaultValue="+1234567890" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="smsLimit">Daily SMS Limit</Label>
              <Input id="smsLimit" type="number" defaultValue="1000" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="smsTemplate">Default SMS Template</Label>
            <Textarea
              id="smsTemplate"
              defaultValue="Your verification code is: {code}. Valid for 5 minutes."
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="enableSMS" defaultChecked />
            <Label htmlFor="enableSMS">Enable SMS notifications</Label>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <div className="font-medium text-foreground">Connection Status</div>
              <div className="text-sm text-muted-foreground">Last tested: 1 hour ago</div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Connected</Badge>
              <Button variant="outline" size="sm">
                Test Connection
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Push Notification Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Push Notifications</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="pushProvider">Push Notification Provider</Label>
            <Select defaultValue="firebase">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="firebase">Firebase Cloud Messaging</SelectItem>
                <SelectItem value="onesignal">OneSignal</SelectItem>
                <SelectItem value="pusher">Pusher</SelectItem>
                <SelectItem value="aws-sns">AWS SNS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            <Label>Notification Types</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Switch id="systemAlerts" defaultChecked />
                <Label htmlFor="systemAlerts">System Alerts</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="securityNotifs" defaultChecked />
                <Label htmlFor="securityNotifs">Security Notifications</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="billingNotifs" defaultChecked />
                <Label htmlFor="billingNotifs">Billing Notifications</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="maintenanceNotifs" defaultChecked />
                <Label htmlFor="maintenanceNotifs">Maintenance Notifications</Label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="batchSize">Batch Size</Label>
              <Input id="batchSize" type="number" defaultValue="1000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="retryAttempts">Retry Attempts</Label>
              <Input id="retryAttempts" type="number" defaultValue="3" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Email Templates */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Send className="w-5 h-5" />
            <span>Email Templates</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {[
              { name: "Welcome Email", status: "active", lastModified: "2024-06-01" },
              { name: "Password Reset", status: "active", lastModified: "2024-05-28" },
              { name: "Payment Failed", status: "active", lastModified: "2024-05-25" },
              { name: "Account Suspended", status: "draft", lastModified: "2024-05-20" },
              { name: "Feature Announcement", status: "active", lastModified: "2024-05-15" },
            ].map((template, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <div className="font-medium text-foreground">{template.name}</div>
                  <div className="text-sm text-muted-foreground">Last modified: {template.lastModified}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={template.status === "active" ? "default" : "secondary"}>{template.status}</Badge>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
