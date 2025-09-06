"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Plus, X, DollarSign, Globe, CreditCard } from "lucide-react"

export function GlobalConfiguration() {
  return (
    <div className="space-y-6">
      {/* Currency Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5" />
            <span>Currency & Pricing</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="defaultCurrency">Default Currency</Label>
              <Select defaultValue="usd">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD - US Dollar</SelectItem>
                  <SelectItem value="eur">EUR - Euro</SelectItem>
                  <SelectItem value="gbp">GBP - British Pound</SelectItem>
                  <SelectItem value="cad">CAD - Canadian Dollar</SelectItem>
                  <SelectItem value="aud">AUD - Australian Dollar</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="currencyDisplay">Currency Display Format</Label>
              <Select defaultValue="symbol">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="symbol">Symbol ($100.00)</SelectItem>
                  <SelectItem value="code">Code (USD 100.00)</SelectItem>
                  <SelectItem value="name">Name (100.00 US Dollars)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Supported Currencies</Label>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Currency
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "CHF", "SEK"].map((currency) => (
                <Badge key={currency} variant="outline" className="flex items-center space-x-1">
                  <span>{currency}</span>
                  <X className="w-3 h-3 cursor-pointer hover:text-destructive" />
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tax Configuration */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="w-5 h-5" />
            <span>Tax Rules</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="defaultTaxRate">Default Tax Rate (%)</Label>
              <Input id="defaultTaxRate" type="number" defaultValue="8.5" step="0.1" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="taxCalculation">Tax Calculation Method</Label>
              <Select defaultValue="inclusive">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inclusive">Tax Inclusive</SelectItem>
                  <SelectItem value="exclusive">Tax Exclusive</SelectItem>
                  <SelectItem value="compound">Compound Tax</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="autoTax" defaultChecked />
            <Label htmlFor="autoTax">Enable automatic tax calculation based on location</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="taxExempt" />
            <Label htmlFor="taxExempt">Allow tax-exempt transactions</Label>
          </div>
        </CardContent>
      </Card>

      {/* Payment Gateway Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5" />
            <span>Payment Gateways</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {[
              { name: "Stripe", status: "active", priority: 1 },
              { name: "PayPal", status: "active", priority: 2 },
              { name: "Razorpay", status: "inactive", priority: 3 },
              { name: "Square", status: "inactive", priority: 4 },
            ].map((gateway, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Switch checked={gateway.status === "active"} />
                  <div>
                    <div className="font-medium text-foreground">{gateway.name}</div>
                    <div className="text-sm text-muted-foreground">Priority: {gateway.priority}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={gateway.status === "active" ? "default" : "secondary"}>{gateway.status}</Badge>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="paymentTimeout">Payment Timeout (minutes)</Label>
              <Input id="paymentTimeout" type="number" defaultValue="15" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="retryAttempts">Failed Payment Retry Attempts</Label>
              <Input id="retryAttempts" type="number" defaultValue="3" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Regional Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Regional Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="defaultTimezone">Default Timezone</Label>
              <Select defaultValue="utc">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
                  <SelectItem value="est">EST (Eastern Standard Time)</SelectItem>
                  <SelectItem value="pst">PST (Pacific Standard Time)</SelectItem>
                  <SelectItem value="gmt">GMT (Greenwich Mean Time)</SelectItem>
                  <SelectItem value="cet">CET (Central European Time)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateFormat">Date Format</Label>
              <Select defaultValue="mdy">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                  <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                  <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                  <SelectItem value="iso">ISO 8601</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="numberFormat">Number Format</Label>
              <Select defaultValue="us">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">1,234.56 (US)</SelectItem>
                  <SelectItem value="eu">1.234,56 (EU)</SelectItem>
                  <SelectItem value="in">1,23,456.78 (Indian)</SelectItem>
                  <SelectItem value="ch">1'234.56 (Swiss)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
