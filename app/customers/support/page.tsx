"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea-field"
import { Button } from "@/components/ui/button"

export default function CustomerSupportPage() {
  return (
    <div className="space-y-4 max-w-md mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Raise a ticket</CardTitle>
          <CardDescription>Order issues, refunds, or general queries</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="Subject" />
          <Input placeholder="Order ID (optional)" />
          <Textarea placeholder="Describe your issue..." rows={5} />
          <Button className="w-full">Submit</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">FAQs</CardTitle>
          <CardDescription>Quick answers to common questions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <details className="rounded-md border p-3">
            <summary className="cursor-pointer font-medium">How to track my order?</summary>
            <p className="mt-2 text-muted-foreground">Go to Orders and tap Track.</p>
          </details>
          <details className="rounded-md border p-3">
            <summary className="cursor-pointer font-medium">Refund timelines</summary>
            <p className="mt-2 text-muted-foreground">Refunds reflect within 5-7 business days.</p>
          </details>
        </CardContent>
      </Card>
    </div>
  )
}


