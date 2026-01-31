'use client'

import { useState } from 'react'
import SplitCalculator from '@/components/split-calculator'
import Header from '@/components/header'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <SplitCalculator />
    </main>
  )
}
