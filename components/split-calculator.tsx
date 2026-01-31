'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import SplitMethodSelector from './split-method-selector'
import ResultsDisplay from './results-display'
import ParticipantForm from './participant-form'

export default function SplitCalculator() {
  const [totalAmount, setTotalAmount] = useState('')
  const [splitMethod, setSplitMethod] = useState<'equal' | 'custom' | 'itemized'>('equal')
  const [participants, setParticipants] = useState<Array<{ name: string; amount?: number }>>([
    { name: 'Person 1' },
    { name: 'Person 2' },
  ])
  const [items, setItems] = useState<Array<{ name: string; price: number; sharedBy: number[] }>>([])
  const [showResults, setShowResults] = useState(false)

  const addParticipant = () => {
    setParticipants([...participants, { name: `Person ${participants.length + 1}` }])
  }

  const updateParticipant = (index: number, name: string, amount?: number) => {
    const updated = [...participants]
    updated[index] = { name, amount }
    setParticipants(updated)
  }

  const removeParticipant = (index: number) => {
    setParticipants(participants.filter((_, i) => i !== index))
  }

  const addItem = () => {
    setItems([...items, { name: '', price: 0, sharedBy: [] }])
  }

  const updateItem = (index: number, name: string, price: number, sharedBy: number[]) => {
    const updated = [...items]
    updated[index] = { name, price, sharedBy }
    setItems(updated)
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const calculateSplits = () => {
    if (!totalAmount || participants.length === 0) return null

    const total = parseFloat(totalAmount)
    if (isNaN(total) || total <= 0) return null

    let splits: Array<{ name: string; owes: number }> = []

    if (splitMethod === 'equal') {
      const perPerson = total / participants.length
      splits = participants.map((p) => ({ name: p.name, owes: perPerson }))
    } else if (splitMethod === 'custom') {
      const totalCustom = participants.reduce((sum, p) => sum + (p.amount || 0), 0)
      if (totalCustom > 0) {
        splits = participants.map((p) => ({
          name: p.name,
          owes: ((p.amount || 0) / totalCustom) * total,
        }))
      }
    } else if (splitMethod === 'itemized') {
      const participantTotals: { [key: number]: number } = {}
      participants.forEach((_, i) => {
        participantTotals[i] = 0
      })

      items.forEach((item) => {
        if (item.sharedBy.length > 0) {
          const pricePerPerson = item.price / item.sharedBy.length
          item.sharedBy.forEach((idx) => {
            participantTotals[idx] = (participantTotals[idx] || 0) + pricePerPerson
          })
        }
      })

      splits = participants.map((p, i) => ({
        name: p.name,
        owes: participantTotals[i] || 0,
      }))
    }

    return splits.map((s) => ({
      ...s,
      owes: Math.round(s.owes * 100) / 100,
    }))
  }

  const results = showResults ? calculateSplits() : null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Tabs defaultValue="calculate" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="calculate">Calculate Split</TabsTrigger>
            <TabsTrigger value="help">How It Works</TabsTrigger>
          </TabsList>

          <TabsContent value="calculate" className="space-y-6">
            {/* Total Amount Input */}
            <Card>
              <CardHeader>
                <CardTitle>Total Bill Amount</CardTitle>
                <CardDescription>Enter the total amount to split</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(e.target.value)}
                    className="text-lg"
                    step="0.01"
                    min="0"
                  />
                  <span className="flex items-center text-lg font-semibold text-primary px-3">$</span>
                </div>
              </CardContent>
            </Card>

            {/* Split Method Selection */}
            <SplitMethodSelector splitMethod={splitMethod} setSplitMethod={setSplitMethod} />

            {/* Participants Section */}
            <Card>
              <CardHeader>
                <CardTitle>Participants</CardTitle>
                <CardDescription>
                  {splitMethod === 'equal'
                    ? 'Everyone pays the same'
                    : splitMethod === 'custom'
                      ? 'Enter custom amounts for each person'
                      : 'Add items and select who ordered them'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ParticipantForm
                  participants={participants}
                  splitMethod={splitMethod}
                  onUpdate={updateParticipant}
                  onRemove={removeParticipant}
                />
                <Button
                  onClick={addParticipant}
                  variant="outline"
                  className="w-full bg-transparent"
                  disabled={participants.length >= 10}
                >
                  + Add Person
                </Button>
              </CardContent>
            </Card>

            {/* Itemized Section */}
            {splitMethod === 'itemized' && (
              <Card>
                <CardHeader>
                  <CardTitle>Items & Orders</CardTitle>
                  <CardDescription>Add items and select who ordered them</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    {items.map((item, idx) => (
                      <div key={idx} className="border rounded-lg p-4 space-y-3 bg-secondary/5">
                        <div className="flex gap-2 items-end">
                          <Input
                            placeholder="Item name"
                            value={item.name}
                            onChange={(e) =>
                              updateItem(idx, e.target.value, item.price, item.sharedBy)
                            }
                            className="flex-1"
                          />
                          <Input
                            type="number"
                            placeholder="0.00"
                            value={item.price || ''}
                            onChange={(e) =>
                              updateItem(idx, item.name, parseFloat(e.target.value) || 0, item.sharedBy)
                            }
                            className="w-24"
                            step="0.01"
                            min="0"
                          />
                          <Button
                            onClick={() => removeItem(idx)}
                            variant="ghost"
                            size="sm"
                            className="text-destructive"
                          >
                            Remove
                          </Button>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">Who ordered this?</label>
                          <div className="grid grid-cols-2 gap-2">
                            {participants.map((participant, pIdx) => (
                              <label
                                key={pIdx}
                                className="flex items-center gap-2 p-2 rounded border border-transparent hover:bg-background/50 cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={item.sharedBy.includes(pIdx)}
                                  onChange={(e) => {
                                    const newSharedBy = e.target.checked
                                      ? [...item.sharedBy, pIdx]
                                      : item.sharedBy.filter((i) => i !== pIdx)
                                    updateItem(idx, item.name, item.price, newSharedBy)
                                  }}
                                  className="w-4 h-4"
                                />
                                <span className="text-sm">{participant.name}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button onClick={addItem} variant="outline" className="w-full bg-transparent">
                    + Add Item
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Calculate Button */}
            <Button
              onClick={() => setShowResults(true)}
              className="w-full py-6 text-lg font-semibold"
              disabled={!totalAmount || participants.length === 0}
            >
              Calculate Split
            </Button>

            {/* Results */}
            {results && <ResultsDisplay results={results} totalAmount={parseFloat(totalAmount)} />}
          </TabsContent>

          <TabsContent value="help" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>How SplitEasy Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-primary mb-2">Equal Split</h3>
                  <p className="text-foreground/70">
                    Everyone pays the same amount. Perfect for group dinners where everyone ordered similarly.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-2">Custom Split</h3>
                  <p className="text-foreground/70">
                    Set custom amounts for each person based on what they can afford or what they want to contribute.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-2">Itemized Split</h3>
                  <p className="text-foreground/70">
                    Add individual items and select who ordered them. Perfect for mixed orders or different meal prices.
                  </p>
                </div>
                <div className="bg-secondary/30 p-4 rounded-lg border border-secondary">
                  <p className="text-sm text-foreground/70">
                    <strong>No Payments, No Tracking:</strong> SplitEasy only calculates what each person owes. All payments are made directly between people—no app involvement needed!
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
