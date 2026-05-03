import { Header } from '@/components/header'
import { DecisionEngine } from '@/components/decision-engine'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <DecisionEngine />
      </main>
    </div>
  )
}
