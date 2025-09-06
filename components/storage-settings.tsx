"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { HardDrive, Cloud, Image, FileText } from "lucide-react"

export function StorageSettings() {
  return (
    <div className="space-y-6">
      {/* Storage Provider */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Cloud className="w-5 h-5" />
            <span>Storage Provider</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="storageProvider">Primary Storage Provider</Label>
            <Select defaultValue="aws-s3">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aws-s3">Amazon S3</SelectItem>
                <SelectItem value="gcp-storage">Google Cloud Storage</SelectItem>
                <SelectItem value="azure-blob">Azure Blob Storage</SelectItem>
                <SelectItem value="digitalocean">DigitalOcean Spaces</SelectItem>
                <SelectItem value="local">Local Storage</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="bucketName">Bucket/Container Name</Label>
              <Input id="bucketName" defaultValue="shopsaas-storage" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="region">Storage Region</Label>
              <Select defaultValue="us-east-1">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us-east-1">US East (N. Virginia)</SelectItem>
                  <SelectItem value="us-west-2">US West (Oregon)</SelectItem>
                  <SelectItem value="eu-west-1">Europe (Ireland)</SelectItem>
                  <SelectItem value="ap-southeast-1">Asia Pacific (Singapore)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="enableCDN" defaultChecked />
            <Label htmlFor="enableCDN">Enable CDN for faster delivery</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="enableCompression" defaultChecked />
            <Label htmlFor="enableCompression">Enable automatic compression</Label>
          </div>
        </CardContent>
      </Card>

      {/* File Size Limits */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <HardDrive className="w-5 h-5" />
            <span>File Size Limits</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="maxImageSize">Max Image Size (MB)</Label>
              <Input id="maxImageSize" type="number" defaultValue="10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxDocumentSize">Max Document Size (MB)</Label>
              <Input id="maxDocumentSize" type="number" defaultValue="25" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="maxVideoSize">Max Video Size (MB)</Label>
              <Input id="maxVideoSize" type="number" defaultValue="100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxTotalSize">Max Total Storage per Tenant (GB)</Label>
              <Input id="maxTotalSize" type="number" defaultValue="50" />
            </div>
          </div>

          <div className="space-y-4">
            <Label>Allowed File Types</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Image className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Images</span>
                </div>
                <div className="flex flex-wrap gap-1 ml-6">
                  {["JPG", "PNG", "GIF", "WebP", "SVG"].map((type) => (
                    <Badge key={type} variant="outline" className="text-xs">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Documents</span>
                </div>
                <div className="flex flex-wrap gap-1 ml-6">
                  {["PDF", "DOC", "DOCX", "XLS", "XLSX", "TXT"].map((type) => (
                    <Badge key={type} variant="outline" className="text-xs">
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Storage Usage */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Current Storage Usage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-foreground">2.4 TB</div>
              <div className="text-sm text-muted-foreground">Total Used</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-foreground">5.0 TB</div>
              <div className="text-sm text-muted-foreground">Total Allocated</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-foreground">48%</div>
              <div className="text-sm text-muted-foreground">Usage Percentage</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Images</span>
                <span className="text-sm text-muted-foreground">1.2 TB (50%)</span>
              </div>
              <Progress value={50} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Documents</span>
                <span className="text-sm text-muted-foreground">800 GB (33%)</span>
              </div>
              <Progress value={33} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Videos</span>
                <span className="text-sm text-muted-foreground">400 GB (17%)</span>
              </div>
              <Progress value={17} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Backup Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Backup & Retention</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-2">
            <Switch id="enableBackup" defaultChecked />
            <Label htmlFor="enableBackup">Enable automatic backups</Label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="backupFrequency">Backup Frequency</Label>
              <Select defaultValue="daily">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="retentionPeriod">Retention Period (days)</Label>
              <Input id="retentionPeriod" type="number" defaultValue="30" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="enableVersioning" defaultChecked />
            <Label htmlFor="enableVersioning">Enable file versioning</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
