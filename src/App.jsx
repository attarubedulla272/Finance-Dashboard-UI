import { Header } from './components/Header'
import { ThemeSync } from './components/ThemeSync'
import { RoleBanner } from './components/RoleBanner'
import { SummaryCards } from './components/SummaryCards'
import { ChartsSection } from './components/ChartsSection'
import { InsightsPanel } from './components/InsightsPanel'
import { TransactionsSection } from './components/TransactionsSection'

export default function App() {
  return (
    <>
      <ThemeSync />
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <div className="min-h-dvh bg-[var(--color-surface)] pb-12">
        <Header />
        <main
          id="main-content"
          className="motion-safe:enter mx-auto max-w-6xl space-y-8 px-4 py-8"
          aria-label="Finance dashboard"
        >
          <RoleBanner />
          <SummaryCards />
          <ChartsSection />
          <InsightsPanel />
          <TransactionsSection />
        </main>
      </div>
    </>
  )
}
