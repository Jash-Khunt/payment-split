'use client';

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface ParticipantFormProps {
  participants: Array<{ name: string; amount?: number }>
  splitMethod: 'equal' | 'custom' | 'itemized'
  onUpdate: (index: number, name: string, amount?: number) => void
  onRemove: (index: number) => void
}

export default function ParticipantForm({
  participants,
  splitMethod,
  onUpdate,
  onRemove,
}: ParticipantFormProps) {
  return (
    <div className="space-y-3">
      {participants.map((participant, idx) => (
        <div key={idx} className="flex gap-2 items-end">
          <Input
            placeholder="Person's name"
            value={participant.name}
            onChange={(e) => onUpdate(idx, e.target.value, participant.amount)}
            className="flex-1"
          />
          {splitMethod === 'custom' && (
            <>
              <span className="text-sm font-medium text-foreground/70">$</span>
              <Input
                type="number"
                placeholder="0.00"
                value={participant.amount || ''}
                onChange={(e) => onUpdate(idx, participant.name, parseFloat(e.target.value) || 0)}
                className="w-24"
                step="0.01"
                min="0"
              />
            </>
          )}
          <Button
            onClick={() => onRemove(idx)}
            variant="ghost"
            size="sm"
            className="text-destructive"
            disabled={participants.length <= 2}
          >
            Remove
          </Button>
        </div>
      ))}
    </div>
  )
}
