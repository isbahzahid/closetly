import React from 'react';
import { CATEGORIES, SEASONS, OCCASIONS } from '../hooks/useCloset';
import './Sidebar.css';

const Sidebar = ({
  activeView,
  onViewChange,
  filters,
  onFilterChange,
  onClearFilters,
  itemCount,
}) => {
  const FilterGroup = ({ label, options, selected, onSelect }) => (
    <div className="filter-group">
      <span className="filter-label">{label}</span>
      <div className="filter-options">
        {options.map((opt) => (
          <button
            key={opt}
            className={`filter-chip ${selected === opt ? 'active' : ''}`}
            onClick={() => onSelect(selected === opt ? null : opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  const hasActiveFilters = filters.category || filters.season || filters.occasion;

  return (
    <aside className="sidebar">
      <div className="sidebar-nav">
        <button
          className={`nav-item ${activeView === 'closet' ? 'active' : ''}`}
          onClick={() => onViewChange('closet')}
        >
          <span className="nav-icon">⛁</span>
          My Closet
          <span className="nav-count">{itemCount}</span>
        </button>
        <button
          className={`nav-item ${activeView === 'builder' ? 'active' : ''}`}
          onClick={() => onViewChange('builder')}
        >
          <span className="nav-icon">✦</span>
          Outfit Builder
        </button>
        <button
          className={`nav-item ${activeView === 'saved' ? 'active' : ''}`}
          onClick={() => onViewChange('saved')}
        >
          <span className="nav-icon">♡</span>
          Saved Outfits
        </button>
      </div>

      {activeView === 'closet' && (
        <div className="sidebar-filters">
          <div className="filters-header">
            <span className="filters-title">Filters</span>
            {hasActiveFilters && (
              <button className="clear-filters" onClick={onClearFilters}>Clear</button>
            )}
          </div>

          <FilterGroup
            label="Category"
            options={CATEGORIES}
            selected={filters.category}
            onSelect={(v) => onFilterChange('category', v)}
          />
          <FilterGroup
            label="Season"
            options={SEASONS}
            selected={filters.season}
            onSelect={(v) => onFilterChange('season', v)}
          />
          <FilterGroup
            label="Occasion"
            options={OCCASIONS}
            selected={filters.occasion}
            onSelect={(v) => onFilterChange('occasion', v)}
          />
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
