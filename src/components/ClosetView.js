import React from 'react';
import ClothingCard from './ClothingCard';
import './ClosetView.css';

const ClosetView = ({ items, loading, filters, onDelete, onAddClick }) => {
  const filtered = items.filter((item) => {
    if (filters.category && item.category !== filters.category) return false;
    if (filters.season && item.season !== filters.season) return false;
    if (filters.occasion && item.occasion !== filters.occasion) return false;
    return true;
  });

  return (
    <div className="closet-view">
      <div className="view-header">
        <div>
          <h2 className="view-title">My Closet</h2>
          <p className="view-sub">{filtered.length} item{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <button className="add-item-btn" onClick={onAddClick}>
          + Add Item
        </button>
      </div>

      {loading ? (
        <div className="closet-loading">
          <div className="closet-spinner" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="closet-empty">
          
          <h3 className="empty-title">
            {items.length === 0 ? 'Your closet is empty' : 'No items match these filters'}
          </h3>
          <p className="empty-sub">
            {items.length === 0
              ? 'Start by adding your first piece of clothing.'
              : 'Try adjusting or clearing your filters.'}
          </p>
          {items.length === 0 && (
            <button className="add-item-btn" onClick={onAddClick}>
              + Add Your First Item
            </button>
          )}
        </div>
      ) : (
        <div className="closet-grid">
          {filtered.map((item) => (
            <ClothingCard key={item.id} item={item} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ClosetView;
