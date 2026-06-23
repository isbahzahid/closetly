import React, { useState, useRef, useEffect } from 'react';
import { CATEGORIES, SEASONS, OCCASIONS } from '../hooks/useCloset';
import './AddItemModal.css';

const PRESET_COLORS = [
  '#3A2E2A', '#FFFFFF', '#D9A8A0', '#C9A98A', '#A8B5A0',
  '#7A6A63', '#E8C4BC', '#B3A39C', '#6E7E66', '#C08B82',
  '#5B4A42', '#D6C3AE',
];

const AddItemModal = ({ open, onClose, onAdd }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [season, setSeason] = useState(SEASONS[2]);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setFile(null);
      setPreview(null);
      setName('');
      setCategory(CATEGORIES[0]);
      setColor(PRESET_COLORS[0]);
      setSeason(SEASONS[2]);
      setOccasion(OCCASIONS[0]);
    }
  }, [open]);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape' && !saving) onClose(); };
    if (open) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose, saving]);

  if (!open) return null;

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onAdd({ file, name, category, color, season, occasion });
      onClose();
    } catch (err) {
      alert('Failed to save item: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => !saving && onClose()}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">Add to Closet</h3>

        <form onSubmit={handleSubmit} className="modal-form">
          <label className="upload-area">
            {preview ? (
              <img src={preview} alt="Preview" className="upload-preview" />
            ) : (
              <div className="upload-placeholder">
                <span className="upload-icon">📷</span>
                <span className="upload-text">Click to upload a photo</span>
                <span className="upload-sub">JPG, PNG up to 5MB</span>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />
          </label>

          <div className="field">
            <label>Name (optional)</label>
            <input
              type="text"
              placeholder="e.g. Linen Shirt"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Category</label>
            <div className="chip-select">
              {CATEGORIES.map((c) => (
                <button
                  type="button"
                  key={c}
                  className={`chip ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Color</label>
            <div className="color-select">
              {PRESET_COLORS.map((c) => (
                <button
                  type="button"
                  key={c}
                  className={`color-dot ${color === c ? 'active' : ''}`}
                  style={{ background: c }}
                  onClick={() => setColor(c)}
                  title={c}
                />
              ))}
              <input
                type="color"
                className="color-custom"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                title="Custom color"
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label>Season</label>
              <div className="chip-select">
                {SEASONS.map((s) => (
                  <button
                    type="button"
                    key={s}
                    className={`chip ${season === s ? 'active' : ''}`}
                    onClick={() => setSeason(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="field">
            <label>Occasion</label>
            <div className="chip-select">
              {OCCASIONS.map((o) => (
                <button
                  type="button"
                  key={o}
                  className={`chip ${occasion === o ? 'active' : ''}`}
                  onClick={() => setOccasion(o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="modal-cancel" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="modal-submit" disabled={saving}>
              {saving ? <span className="btn-spinner" /> : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;
