import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { MyGroups } from './components/MyGroups';
import { JoinGroup } from './components/JoinGroup';
import { CreateGroup } from './components/CreateGroup';
import { Profile } from './components/Profile';
import { Payments } from './components/Payments';

export type View = 'dashboard' | 'my-groups' | 'join-group' | 'create-group' | 'profile' | 'payments';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'my-groups':
        return <MyGroups />;
      case 'join-group':
        return <JoinGroup />;
      case 'create-group':
        return <CreateGroup />;
      case 'profile':
        return <Profile />;
      case 'payments':
        return <Payments />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      <main className="container mx-auto px-4 py-6">
        {renderView()}
      </main>
    </div>
  );
}

export default App;