import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useCloset } from './hooks/useCloset';
import { useOutfits } from './hooks/useOutfits';
import AuthPage from './components/AuthPage';
import Sidebar from './components/Sidebar';
import ClosetView from './components/ClosetView';
import OutfitBuilder from './components/OutfitBuilder';
import SavedOutfits from './components/SavedOutfits';
import AddItemModal from './components/AddItemModal';
import './App.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { items, loading: itemsLoading, addItem, deleteItem } = useCloset(user?.uid);
  const { outfits, loading: outfitsLoading, saveOutfit, deleteOutfit } = useOutfits(user?.uid);

  const [activeView, setActiveView] = useState('closet');
  const [modalOpen, setModalOpen] = useState(false);
  const [filters, setFilters] = useState({ category: null, season: null, occasion: null });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({ category: null, season: null, occasion: null });
  };

  const initials = (user?.displayName || user?.email || '?')
    .split(' ')
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
        
          <span className="brand-name">Closetly</span>
        </div>
        <div className="header-user">
          <span className="user-avatar">{initials}</span>
          <span className="user-name">{user?.displayName || user?.email}</span>
          <button className="logout-btn" onClick={logout} title="Sign out">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </header>

      <div className="app-body">
        <Sidebar
          activeView={activeView}
          onViewChange={setActiveView}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          itemCount={items.length}
        />

        <main className="app-main">
          {activeView === 'closet' && (
            <ClosetView
              items={items}
              loading={itemsLoading}
              filters={filters}
              onDelete={deleteItem}
              onAddClick={() => setModalOpen(true)}
            />
          )}

          {activeView === 'builder' && (
            <OutfitBuilder items={items} onSaveOutfit={saveOutfit} />
          )}

          {activeView === 'saved' && (
            <SavedOutfits
              outfits={outfits}
              items={items}
              loading={outfitsLoading}
              onDelete={deleteOutfit}
            />
          )}
        </main>
      </div>

      <AddItemModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addItem}
      />
    </div>
  );
};

const AppContent = () => {
  const { user } = useAuth();
  return user ? <Dashboard /> : <AuthPage />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
