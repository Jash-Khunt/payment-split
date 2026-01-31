'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Result {
  name: string
  owes: number
}

interface ResultsDisplayProps {
  results: Result[]
  totalAmount: number
}

export default function ResultsDisplay({ results, totalAmount }: ResultsDisplayProps) {
  const handleShare = () => {
    const text = results
      .map((r) => `${r.name}: $${r.owes.toFixed(2)}`)
      .join('\n')

    const fullMessage = `Split from SplitEasy:\n\n${text}\n\nTotal: $${totalAmount.toFixed(2)}`

    if (navigator.share) {
      navigator.share({
        title: 'SplitEasy Results',
        text: fullMessage,
      })
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(fullMessage).then(() => {
        alert('Results copied to clipboard!')
      })
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <Card className="border-2 border-primary/30 bg-primary/5">
      <CardHeader>
        <CardTitle className="text-primary">Split Breakdown</CardTitle>
        <CardDescription>Each person's share of the bill</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {results.map((result, idx) => (
            <div key={idx} className="flex justify-between items-center p-3 bg-card rounded-lg border border-border">
              <span className="font-medium text-foreground">{result.name}</span>
              <span className="text-lg font-bold text-primary">${result.owes.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="bg-secondary/30 p-4 rounded-lg border border-secondary flex justify-between items-center">
          <span className="font-semibold text-foreground">Total Bill</span>
          <span className="text-2xl font-bold text-primary">${totalAmount.toFixed(2)}</span>
        </div>

        <div className="flex gap-2 pt-4">
          <Button onClick={handleShare} variant="outline" className="flex-1 bg-transparent">
            Share Results
          </Button>
          <Button onClick={handlePrint} variant="outline" className="flex-1 bg-transparent">
            Print
          </Button>
        </div>

        <div className="bg-accent/20 p-3 rounded-lg text-sm text-foreground/70 text-center">
          Share this breakdown with your group to avoid any awkward conversations about who pays what!
        </div>
      </CardContent>
    </Card>
  )
}
