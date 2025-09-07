"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function CustomerRewardsPage() {
  const points = 1250
  const nextTier = "Gold"
  const progress = 65

  return (
    <div className="space-y-4 max-w-md mx-auto">
      <Card className="bg-accent/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Loyalty balance</CardTitle>
          <CardDescription>Earn points on every purchase</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold">{points}</p>
              <p className="text-xs text-muted-foreground">Points available</p>
            </div>
            <Badge>Silver</Badge>
          </div>
          <div className="mt-3">
            <Progress value={progress} />
            <p className="mt-1 text-xs text-muted-foreground">{100 - progress}% to {nextTier} tier</p>
          </div>
          <Button className="w-full mt-3">Redeem points</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Member-exclusive deals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="rounded-md p-3 bg-accent">Extra 5% off on checkout</div>
          <div className="rounded-md p-3 bg-accent">Free delivery on orders over $50</div>
        </CardContent>
      </Card>
    </div>
  )
}


