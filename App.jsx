import { useState } from 'react';
import { Save, FolderOpen, FileText, Printer, Search, X } from 'lucide-react';

export default function Notepad() {
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('Untitled');
  const [openMenu, setOpenMenu] = useState(null);
  const [showAbout, setShowAbout] = useState(false);
  const [showFind, setShowFind] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const menuItems = {
    File: [
      { label: 'New', action: handleNew, shortcut: 'Ctrl+N' },
      { label: 'Open', action: handleOpen, shortcut: 'Ctrl+O' },
      { label: 'Save', action: handleSave, shortcut: 'Ctrl+S' },
      { label: 'Save As...', action: handleSaveAs, shortcut: 'Ctrl+Shift+S' },
      { type: 'divider' },
      { label: 'Print', action: handlePrint, shortcut: 'Ctrl+P' },
    ],
    Edit: [
      { label: 'Undo', action: () => document.execCommand('undo'), shortcut: 'Ctrl+Z' },
      { label: 'Redo', action: () => document.execCommand('redo'), shortcut: 'Ctrl+Y' },
      { type: 'divider' },
      { label: 'Cut', action: () => document.execCommand('cut'), shortcut: 'Ctrl+X' },
      { label: 'Copy', action: () => document.execCommand('copy'), shortcut: 'Ctrl+C' },
      { label: 'Paste', action: () => navigator.clipboard.readText().then(t => setText(text + t)), shortcut: 'Ctrl+V' },
      { type: 'divider' },
      { label: 'Find', action: () => setShowFind(true), shortcut: 'Ctrl+F' },
      { label: 'Select All', action: () => document.execCommand('selectAll'), shortcut: 'Ctrl+A' },
    ],
    Format: [
      { label: 'Word Wrap', action: () => {}, shortcut: '' },
      { label: 'Font...', action: () => alert('Font settings'), shortcut: '' },
    ],
    View: [
      { label: 'Status Bar', action: () => {}, shortcut: '' },
      { label: 'Zoom In', action: () => {}, shortcut: 'Ctrl++' },
      { label: 'Zoom Out', action: () => {}, shortcut: 'Ctrl+-' },
    ],
    Help: [
      { label: 'View Help', action: () => alert('Help documentation'), shortcut: '' },
      { label: 'About Notepad', action: () => setShowAbout(true), shortcut: '' },
    ],
  };

  function handleNew() {
    if (text && confirm('Do you want to save changes?')) {
      handleSave();
    }
    setText('');
    setFileName('Untitled');
    setOpenMenu(null);
  }

  function handleOpen() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setText(event.target.result);
          setFileName(file.name.replace('.txt', ''));
        };
        reader.readAsText(file);
      }
    };
    input.click();
    setOpenMenu(null);
  }

  function handleSave() {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setOpenMenu(null);
  }

  function handleSaveAs() {
    const newName = prompt('Enter file name:', fileName);
    if (newName) {
      setFileName(newName);
      handleSave();
    }
    setOpenMenu(null);
  }

  function handlePrint() {
    window.print();
    setOpenMenu(null);
  }

  return (
    <>
      <style>{`
        .notepad-container {
          height: 100vh;
          display: flex;
          flex-direction: column;
          background: linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #e0e7ff 100%);
        }

        .menu-bar {
          background: linear-gradient(90deg, #1e293b 0%, #4338ca 100%);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          padding: 8px 12px;
        }

        .file-info {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-right: 24px;
        }

        .file-icon {
          color: #c7d2fe;
        }

        .file-name {
          font-size: 14px;
          font-weight: 600;
          color: white;
        }

        .menu-items {
          display: flex;
          align-items: center;
        }

        .menu-button {
          padding: 6px 16px;
          font-size: 14px;
          color: #f1f5f9;
          background: transparent;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .menu-button:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .dropdown-overlay {
          position: fixed;
          inset: 0;
          z-index: 10;
        }

        .dropdown-menu {
          position: absolute;
          left: 0;
          top: 100%;
          margin-top: 4px;
          width: 224px;
          background: white;
          border: 1px solid #e0e7ff;
          border-radius: 8px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          z-index: 20;
          padding: 6px 0;
        }

        .menu-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, #c7d2fe, transparent);
          margin: 6px 8px;
        }

        .menu-item {
          width: 100%;
          padding: 8px 16px;
          text-align: left;
          font-size: 14px;
          color: #334155;
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.15s;
        }

        .menu-item:hover {
          background: linear-gradient(90deg, #eef2ff, #dbeafe);
        }

        .menu-shortcut {
          font-size: 12px;
          color: #818cf8;
          font-weight: 500;
        }

        .find-bar {
          background: linear-gradient(90deg, #e0e7ff, #dbeafe);
          border-bottom: 1px solid #c7d2fe;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.05);
        }

        .find-icon {
          color: #4f46e5;
        }

        .find-input {
          flex: 1;
          padding: 8px 16px;
          border: 1px solid #c7d2fe;
          border-radius: 8px;
          font-size: 14px;
          background: white;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
          outline: none;
        }

        .find-input:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.1);
        }

        .close-button {
          padding: 6px;
          background: transparent;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .close-button:hover {
          background: #c7d2fe;
        }

        .close-icon {
          color: #4f46e5;
        }

        .editor-wrapper {
          flex: 1;
          overflow: hidden;
          padding: 24px;
        }

        .editor-container {
          height: 100%;
          background: white;
          border-radius: 16px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }

        .text-area {
          width: 100%;
          height: 100%;
          padding: 24px;
          color: #1e293b;
          background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
          resize: none;
          border: none;
          outline: none;
          font-size: 16px;
          line-height: 1.7;
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
        }

        .text-area::placeholder {
          color: #94a3b8;
        }

        .status-bar {
          background: linear-gradient(90deg, #f1f5f9, #e0e7ff);
          border-top: 1px solid #c7d2fe;
          padding: 8px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          color: #475569;
          box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.05);
        }

        .status-left {
          display: flex;
          align-items: center;
          gap: 16px;
          font-weight: 500;
        }

        .status-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #6366f1;
        }

        .status-separator {
          color: #cbd5e1;
        }

        .status-badge {
          padding: 2px 8px;
          background: #e0e7ff;
          color: #4338ca;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 30;
        }

        .modal-content {
          background: white;
          border-radius: 16px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          padding: 32px;
          width: 384px;
          border: 1px solid #e0e7ff;
        }

        .modal-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .modal-icon-wrapper {
          padding: 12px;
          background: linear-gradient(135deg, #6366f1 0%, #3b82f6 100%);
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(99, 102, 241, 0.3);
        }

        .modal-icon {
          color: white;
        }

        .modal-title {
          font-size: 24px;
          font-weight: bold;
          background: linear-gradient(90deg, #4f46e5, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .modal-version {
          font-size: 14px;
          color: #64748b;
          font-weight: 500;
        }

        .modal-text {
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .modal-button {
          width: 100%;
          padding: 12px 16px;
          background: linear-gradient(90deg, #6366f1, #3b82f6);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 500;
          cursor: pointer;
          box-shadow: 0 4px 6px rgba(99, 102, 241, 0.3);
          transition: all 0.2s;
        }

        .modal-button:hover {
          background: linear-gradient(90deg, #4f46e5, #2563eb);
          box-shadow: 0 6px 8px rgba(99, 102, 241, 0.4);
        }
      `}</style>

      <div className="notepad-container">
        {/* Menu Bar */}
        <div className="menu-bar">
          <div className="file-info">
            <FileText size={20} className="file-icon" />
            <span className="file-name">{fileName}.txt</span>
          </div>
          <div className="menu-items">
            {Object.keys(menuItems).map((menu) => (
              <div key={menu} style={{ position: 'relative' }}>
                <button
                  onClick={() => setOpenMenu(openMenu === menu ? null : menu)}
                  className="menu-button"
                >
                  {menu}
                </button>
                
                {openMenu === menu && (
                  <>
                    <div className="dropdown-overlay" onClick={() => setOpenMenu(null)} />
                    <div className="dropdown-menu">
                      {menuItems[menu].map((item, idx) =>
                        item.type === 'divider' ? (
                          <div key={idx} className="menu-divider" />
                        ) : (
                          <button key={idx} onClick={item.action} className="menu-item">
                            <span>{item.label}</span>
                            {item.shortcut && <span className="menu-shortcut">{item.shortcut}</span>}
                          </button>
                        )
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Find Bar */}
        {showFind && (
          <div className="find-bar">
            <Search size={16} className="find-icon" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Find text..."
              className="find-input"
              autoFocus
            />
            <button onClick={() => setShowFind(false)} className="close-button">
              <X size={16} className="close-icon" />
            </button>
          </div>
        )}

        {/* Text Area */}
        <div className="editor-wrapper">
          <div className="editor-container">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Start typing your thoughts..."
              className="text-area"
            />
          </div>
        </div>

        {/* Status Bar */}
        <div className="status-bar">
          <div className="status-left">
            <div className="status-item">
              <div className="status-dot"></div>
              <span>Line 1, Col 1</span>
            </div>
            <span className="status-separator">•</span>
            <span>{text.length} characters</span>
            <span className="status-separator">•</span>
            <span>{text.split('\n').length} lines</span>
            <span className="status-separator">•</span>
            <span>{text.split(/\s+/).filter(Boolean).length} words</span>
          </div>
          <div className="status-badge">UTF-8</div>
        </div>

        {/* About Dialog */}
        {showAbout && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <div className="modal-icon-wrapper">
                  <FileText size={32} className="modal-icon" />
                </div>
                <div>
                  <h2 className="modal-title">Elegant Notepad</h2>
                  <p className="modal-version">Version 1.0</p>
                </div>
              </div>
              <p className="modal-text">
                A beautiful, modern text editor designed for clarity and comfort. Write with style and simplicity.
              </p>
              <button onClick={() => setShowAbout(false)} className="modal-button">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}