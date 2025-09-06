"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RefreshCw, Mail, AlertTriangle } from "lucide-react"

const failedPayments = [
  {
    id: "PAY-2024-001",
    tenant: "FoodChain Co",
    amount: 29,
    plan: "Starter",
    reason: "Card expired",
    attempts: 3,
    lastAttempt: "2024-06-15",
    nextRetry: "2024-06-18",
    status: "retrying",
  },
  {
    id: "PAY-2024-002",
    tenant: "TechCorp Ltd",
    amount: 299,
    plan: "Enterprise",
    reason: "Insufficient funds",
    attempts: 2,
    lastAttempt: "2024-06-14",
    nextRetry: "2024-06-17",
    status: "retrying",
  },
  {
    id: "PAY-2024-003",
    tenant: "RetailShop Inc",
    amount: 99,
    plan: "Pro",
    reason: "Card declined",
    attempts: 5,
    lastAttempt: "2024-06-10",
    nextRetry: null,
    status: "failed",
  },
]

export function FailedPayments() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "retrying":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Retrying</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Failed This Month</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">23</div>
            <p className="text-xs text-muted-foreground">-12% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Revenue at Risk</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$2,847</div>
            <p className="text-xs text-muted-foreground">Pending recovery</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Recovery Rate</CardTitle>
            <RefreshCw className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">68%</div>
            <p className="text-xs text-muted-foreground">Successful recoveries</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Recent Failed Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payment ID</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Failure Reason</TableHead>
                <TableHead>Attempts</TableHead>
                <TableHead>Last Attempt</TableHead>
                <TableHead>Next Retry</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {failedPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id}</TableCell>
                  <TableCell>{payment.tenant}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{payment.plan}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">${payment.amount}</TableCell>
                  <TableCell className="text-muted-foreground">{payment.reason}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{payment.attempts}/5</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{payment.lastAttempt}</TableCell>
                  <TableCell className="text-muted-foreground">{payment.nextRetry || "No more retries"}</TableCell>
                  <TableCell>{getStatusBadge(payment.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      {payment.status === "retrying" && (
                        <Button variant="ghost" size="sm">
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
