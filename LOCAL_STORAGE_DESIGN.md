# Local Storage Design Document

## Overview

CodeQuest uses **browser-native localStorage** for all user data persistence. This approach enables a completely serverless, privacy-first architecture where user progress is stored exclusively on their device.

---

## Storage Architecture

### Technology: `localStorage` API

```javascript
// Storage Keys Used
'codequest_progress'        // Challenge completion & current challenge ID
'codequest_user_progress_v2' // XP, completed levels, last completed level
```

### How It Works

```mermaid
flowchart LR
    A[User Action] --> B[React State Update]
    B --> C[useEffect Trigger]
    C --> D[localStorage.setItem]
    D --> E[Data Persisted]
    
    F[Page Load] --> G[localStorage.getItem]
    G --> H[Hydrate React State]
```

### Data Structure

```json
{
  "codequest_user_progress_v2": {
    "xp": 350,
    "completedLevels": ["html-forest", "css-peaks", "layout-canyon"],
    "lastCompletedLevel": "layout-canyon"
  },
  "codequest_progress": {
    "completed": [1, 2, 3, 4, 5],
    "currentId": 6
  }
}
```

---

## Core Requirements ✅

| Requirement | Implementation |
|-------------|----------------|
| **Isolated per browser/device** | localStorage is origin-bound and never shared across browsers or devices |
| **Persists across page reloads** | localStorage survives page refresh, tab close, and browser restart |
| **Removed on clear data** | Clears when user clears browser data or uses private/incognito mode |
| **Stateless server** | No server-side storage, no user identification, no cookies |

---

## When Data Will Be Lost

> [!WARNING]
> Users will lose their progress in these scenarios:

| Scenario | Data Lost? | Notes |
|----------|------------|-------|
| Page refresh | ❌ No | Data persists |
| Close browser | ❌ No | Data persists |
| Restart computer | ❌ No | Data persists |
| Switch to different browser | ✅ Yes | localStorage is browser-specific |
| Use incognito/private mode | ✅ Yes | Private modes don't persist localStorage |
| Clear browser data/cache | ✅ Yes | "Clear browsing data" removes localStorage |
| Use different device | ✅ Yes | No sync between devices |
| Different browser profile | ✅ Yes | Each profile has isolated storage |

---

## Technical Limitations

### Storage Quota
- **Limit**: ~5-10 MB per origin (varies by browser)
- **CodeQuest Usage**: < 10 KB (minimal risk of exceeding)

### No Cross-Device Sync
- Data stays on the device where it was created
- No way to transfer progress without export/import

### Security Considerations
- localStorage is **not encrypted** (but data isn't sensitive)
- Accessible via browser DevTools (acceptable for game progress)
- Vulnerable to XSS attacks (mitigate with proper sanitization)

### Browser Support
- Supported in all modern browsers
- May be disabled in private/incognito modes in some browsers

---

## Current Implementation

### Storage Utility (`src/utils/storage.js`)

```javascript
const STORAGE_KEY = 'codequest_progress';

export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
}

export function loadProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load progress:', error);
    return null;
  }
}
```

### Context Provider (`src/context/UserProgressContext.jsx`)

- Loads from localStorage on mount
- Auto-saves to localStorage on every state change
- Provides `useProgress()` hook for components

---

## Recommended UX Improvements

### 1. Autosave Indicator

Show users when their data is being saved:

```jsx
// Component showing save status
function AutosaveIndicator({ lastSaved }) {
  return (
    <div className="flex items-center gap-2 text-sm text-green-600">
      <span className="animate-pulse">●</span>
      Saved {formatRelativeTime(lastSaved)}
    </div>
  );
}
```

### 2. Export/Import Functionality

Allow users to backup and restore progress:

```javascript
// Export progress as JSON file
export function exportProgress() {
  const data = {
    progress: localStorage.getItem('codequest_progress'),
    userProgress: localStorage.getItem('codequest_user_progress_v2'),
    exportedAt: new Date().toISOString()
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `codequest-backup-${Date.now()}.json`;
  a.click();
}

// Import progress from JSON file
export function importProgress(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.progress) localStorage.setItem('codequest_progress', data.progress);
        if (data.userProgress) localStorage.setItem('codequest_user_progress_v2', data.userProgress);
        resolve(true);
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsText(file);
  });
}
```

### 3. Storage Warning Banner

Warn users in risky situations:

```jsx
function StorageWarning() {
  const [isPrivate, setIsPrivate] = useState(false);
  
  useEffect(() => {
    // Detect private browsing (not 100% reliable but helpful)
    try {
      localStorage.setItem('test', 'test');
      localStorage.removeItem('test');
    } catch (e) {
      setIsPrivate(true);
    }
  }, []);
  
  if (!isPrivate) return null;
  
  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4">
      ⚠️ You appear to be in private/incognito mode. 
      Your progress will not be saved when you close this window.
    </div>
  );
}
```

### 4. First-Time User Notification

Explain storage to new users:

```jsx
function WelcomeModal() {
  return (
    <div className="modal">
      <h2>📍 Your Progress is Saved Locally</h2>
      <p>
        Your achievements and XP are stored in this browser only. 
        For extra safety, use <strong>Export Progress</strong> to create a backup.
      </p>
      <ul>
        <li>✅ Saved automatically after each action</li>
        <li>✅ Persists when you close the browser</li>
        <li>⚠️ Won't sync to other devices</li>
      </ul>
    </div>
  );
}
```

---

## Alternative Storage Options (Not Recommended for This Use Case)

| Option | Server Required | Cross-Device Sync | Complexity |
|--------|-----------------|-------------------|------------|
| **localStorage** ✅ | No | No | Low |
| IndexedDB | No | No | Medium |
| Cookies | No | No | Low |
| Firebase | Yes | Yes | High |
| Custom Backend | Yes | Yes | Very High |

**Recommendation**: localStorage is ideal for CodeQuest because:
- No sensitive data (just game progress)
- Simple read/write operations
- No need for cross-device sync
- Aligns with privacy-first, serverless architecture

---

## Summary

The localStorage-based approach provides:

- ✅ **Zero server infrastructure** - No database, no user accounts
- ✅ **Complete privacy** - Data never leaves the user's device
- ✅ **Automatic persistence** - No manual save required
- ✅ **Instant load/save** - Synchronous API, no network latency

With the addition of export/import functionality and clear user communication, this approach provides an excellent balance of simplicity and user experience.
