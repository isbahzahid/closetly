import React, { useState } from 'react';
import './ClothingCard.css';

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14H6L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4h6v2"/>
  </svg>
);

const ClothingCard = ({ item, onDelete, selectable, selected, onSelect }) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = (e) => {
    e.stopPropagation();
    if (confirmDelete) {
      onDelete(item);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 2500);
    }
  };

  return (
    <div
      className={`clothing-card ${selectable ? 'selectable' : ''} ${selected ? 'selected' : ''}`}
      onClick={selectable ? () => onSelect(item) : undefined}
    >
      <div className="clothing-img-wrap">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name || item.category} className="clothing-img" />
        ) : (
          <div className="clothing-img-placeholder">
            <span>{item.category?.[0] || '?'}</span>
          </div>
        )}

        {selected && (
          <div className="selected-badge">✓</div>
        )}

        {!selectable && onDelete && (
          <button
            className={`card-delete-btn ${confirmDelete ? 'confirm' : ''}`}
            onClick={handleDelete}
            title={confirmDelete ? 'Click again to confirm' : 'Delete'}
          >
            {confirmDelete ? 'Sure?' : <TrashIcon />}
          </button>
        )}

        <span
          className="color-swatch"
          style={{ background: item.color || '#ccc' }}
          title={item.color}
        />
      </div>

      <div className="clothing-info">
        {item.name && <p className="clothing-name">{item.name}</p>}
        <div className="clothing-tags">
          <span className="tag tag-category">{item.category}</span>
          <span className="tag tag-season">{item.season}</span>
          <span className="tag tag-occasion">{item.occasion}</span>
        </div>
      </div>
    </div>
  );
};

export default ClothingCard;
