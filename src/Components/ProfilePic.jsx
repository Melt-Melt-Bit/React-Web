import { useRef, useState } from 'react';
import './ProfilePic.css'

const MAX_MB = 2;

export default function AvatarUpload({ size = 40, storageKey = 'shelf-avatar' }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const [src, setSrc] = useState(() => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  });

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Choose an image file.');
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Image must be under ${MAX_MB} MB.`);
      return;
    }

    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      setSrc(reader.result);
      try {
        localStorage.setItem(storageKey, reader.result); // keeps it after refresh
      } catch {
        /* storage full or blocked: the picture still shows this session */
      }
    };
    reader.readAsDataURL(file);
    e.target.value = ''; // lets you pick the same file again
  };

  return (
    <div className="avatar-upload">
      <button
        type="button"
        className="avatar-btn"
        style={{ width: size, height: size }}
        onClick={() => inputRef.current.click()}
        aria-label="Upload profile picture"
      >
        {src ? (
          <img src={src} alt="Your profile" />
        ) : (
          <svg viewBox="0 0 24 24" width="55%" height="55%" aria-hidden="true">
            <circle cx="12" cy="8" r="4.2" fill="currentColor" />
            <path d="M3.5 21c1.4-4.4 4.8-6 8.5-6s7.1 1.6 8.5 6z" fill="currentColor" />
          </svg>
        )}
        <span className="avatar-edit" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="45%" height="45%">
            <path
              d="M4 8h3l1.5-2h7L17 8h3v11H4z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        hidden
      />

      {error && <p className="avatar-error" role="alert">{error}</p>}
    </div>
  );
}