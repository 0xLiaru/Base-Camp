import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import EventGrid from './components/EventGrid'
import EventDetail from './components/EventDetail'
import TasksSection from './components/TasksSection'
import LeaderboardSection from './components/LeaderboardSection'
import AboutSection from './components/AboutSection'
import Profile from './components/Profile'
import WalletPicker from './components/WalletPicker'

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [currentView, setCurrentView] = useState('home')

  return (
    <div className="relative min-h-screen bg-dark-900">
      <Header currentView={currentView} onNavigate={setCurrentView} />

      {currentView === 'home' ? (
        <main>
          <Hero />
          <EventGrid onEventClick={setSelectedEvent} />
          <TasksSection />
          <LeaderboardSection />
          <AboutSection />
        </main>
      ) : currentView === 'profile' ? (
        <Profile onBack={() => setCurrentView('home')} />
      ) : null}

      {/* Event Detail Modal */}
      {selectedEvent && (
        <EventDetail
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}

      {/* Wallet Picker Modal */}
      <WalletPicker />
    </div>
  )
}


