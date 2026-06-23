import React, { useState } from 'react';
import './SavedOutfits.css';

const SavedOutfits = ({ outfits, items, loading, onDelete }) => {
  const [confirmId, setConfirmId] = useState(null);

  const getItemsForOutfit = (outfit) =>
    outfit.itemIds.map((id) => items.find((i) => i.id === id)).filter(Boolean);

  const handleDelete = (id) => {
    if (confirmId === id) {
      onDelete(id);
      setConfirmId(null);
    } else {
      setConfirmId(id);
      setTimeout(() => setConfirmId(null), 2500);
    }
  };

  return (
    <div className="saved-view">
      <div className="view-header">
        <div>
          <h2 className="view-title">Saved Outfits</h2>
          <p className="view-sub">{outfits.length} outfit{outfits.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {loading ? (
        <div className="closet-loading">
          <div className="closet-spinner" />
        </div>
      ) : outfits.length === 0 ? (
        <div className="closet-empty">
          <span className="empty-icon">♡</span>
          <h3 className="empty-title">No saved outfits yet</h3>
          <p className="empty-sub">Head to the Outfit Builder to create your first look.</p>
        </div>
      ) : (
        <div className="outfits-grid">
          {outfits.map((outfit) => {
            const outfitItems = getItemsForOutfit(outfit);
            return (
              <div key={outfit.id} className="outfit-card">
                <div className="outfit-card-header">
                  <h3 className="outfit-name">{outfit.name}</h3>
                  <button
                    className={`outfit-delete ${confirmId === outfit.id ? 'confirm' : ''}`}
                    onClick={() => handleDelete(outfit.id)}
                  >
                    {confirmId === outfit.id ? 'Sure?' : '×'}
                  </button>
                </div>
                <div className="outfit-items">
                  {outfitItems.map((item) => (
                    <div key={item.id} className="outfit-item-thumb" title={item.category}>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.category} />
                      ) : (
                        <div className="thumb-placeholder" style={{ background: item.color }} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="outfit-tags">
                  {outfitItems.map((item) => (
                    <span key={item.id} className="outfit-tag">{item.category}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SavedOutfits;
