'use client';

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface SplitMethodSelectorProps {
  splitMethod: 'equal' | 'custom' | 'itemized'
  setSplitMethod: (method: 'equal' | 'custom' | 'itemized') => void
}

export default function SplitMethodSelector({ splitMethod, setSplitMethod }: SplitMethodSelectorProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm font-medium text-foreground/70 mb-3">Choose how to split</p>
        <div className="grid grid-cols-3 gap-3">
          <Button
            onClick={() => setSplitMethod('equal')}
            variant={splitMethod === 'equal' ? 'default' : 'outline'}
            className="h-auto flex-col py-3"
          >
            <span className="text-lg mb-1">😊</span>
            <span className="text-sm">Equal</span>
          </Button>
          <Button
            onClick={() => setSplitMethod('custom')}
            variant={splitMethod === 'custom' ? 'default' : 'outline'}
            className="h-auto flex-col py-3"
          >
            <span className="text-lg mb-1">💰</span>
            <span className="text-sm">Custom</span>
          </Button>
          <Button
            onClick={() => setSplitMethod('itemized')}
            variant={splitMethod === 'itemized' ? 'default' : 'outline'}
            className="h-auto flex-col py-3"
          >
            <span className="text-lg mb-1">🍽️</span>
            <span className="text-sm">Itemized</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
