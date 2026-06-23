import React, { useState } from 'react';
import { CATEGORIES } from '../hooks/useCloset';
import ClothingCard from './ClothingCard';
import './OutfitBuilder.css';

const OutfitBuilder = ({ items, onSaveOutfit }) => {
  const [selections, setSelections] = useState({});
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [outfitName, setOutfitName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const itemsByCategory = (cat) => items.filter((i) => i.category === cat);

  const handleSelect = (item) => {
    setSelections((prev) => {
      const isSame = prev[item.category]?.id === item.id;
      return { ...prev, [item.category]: isSame ? null : item };
    });
    setSaved(false);
  };

  const selectedItems = Object.values(selections).filter(Boolean);
  const selectedCount = selectedItems.length;

  const handleSave = async () => {
    if (selectedCount === 0) return;
    setSaving(true);
    try {
      await onSaveOutfit({
        name: outfitName || `Outfit with ${selectedItems[0].category}`,
        itemIds: selectedItems.map((i) => i.id),
      });
      setSaved(true);
      setOutfitName('');
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => {
    setSelections({});
    setOutfitName('');
  };

  return (
    <div className="builder-view">
      <div className="view-header">
        <div>
          <h2 className="view-title">Outfit Builder</h2>
          <p className="view-sub">Pick one piece from each category to build a look</p>
        </div>
      </div>

      <div className="builder-layout">
        {/* Preview panel */}
        <div className="outfit-preview">
          <h3 className="preview-heading">Your Outfit</h3>

          {selectedCount === 0 ? (
            <div className="preview-empty">
              <span className="preview-empty-icon">👗</span>
              <p>Select items from the categories<br />to build your outfit</p>
            </div>
          ) : (
            <div className="preview-grid">
              {CATEGORIES.map((cat) => {
                const item = selections[cat];
                return (
                  <div key={cat} className={`preview-slot ${item ? 'filled' : ''}`}>
                    {item ? (
                      <>
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.name} className="preview-img" />
                        ) : (
                          <div className="preview-placeholder" style={{ background: item.color }} />
                        )}
                        <button
                          className="preview-remove"
                          onClick={() => setSelections((prev) => ({ ...prev, [cat]: null }))}
                        >
                          ×
                        </button>
                      </>
                    ) : (
                      <span className="preview-slot-label">{cat}</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {selectedCount > 0 && (
            <div className="save-outfit-block">
              <input
                type="text"
                className="outfit-name-input"
                placeholder="Name this outfit (optional)"
                value={outfitName}
                onChange={(e) => setOutfitName(e.target.value)}
              />
              <div className="save-actions">
                <button className="clear-outfit-btn" onClick={handleClear}>Clear</button>
                <button className="save-outfit-btn" onClick={handleSave} disabled={saving}>
                  {saving ? <span className="btn-spinner" /> : saved ? '✓ Saved' : 'Save Outfit'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Item picker */}
        <div className="item-picker">
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                {selections[cat] && <span className="tab-check">✓</span>}
              </button>
            ))}
          </div>

          {itemsByCategory(activeCategory).length === 0 ? (
            <div className="picker-empty">
              <p>No {activeCategory.toLowerCase()} in your closet yet.</p>
            </div>
          ) : (
            <div className="picker-grid">
              {itemsByCategory(activeCategory).map((item) => (
                <ClothingCard
                  key={item.id}
                  item={item}
                  selectable
                  selected={selections[item.category]?.id === item.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OutfitBuilder;
