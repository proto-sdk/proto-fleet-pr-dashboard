// Renderer process script for Fleet PR Dashboard
// This file handles any renderer-specific functionality

window.addEventListener('DOMContentLoaded', () => {
  // Add any renderer-specific initialization here
  console.log('Fleet PR Dashboard loaded');
  
  // Prevent drag and drop of files
  document.addEventListener('dragover', (e) => {
    e.preventDefault();
    return false;
  });
  
  document.addEventListener('drop', (e) => {
    e.preventDefault();
    return false;
  });
  
  // Add keyboard shortcuts info to the page
  const addKeyboardShortcuts = () => {
    const shortcuts = [
      'Cmd+R: Reload',
      'Cmd+Shift+R: Force Reload',
      'F12: Toggle Developer Tools',
      'Cmd+0: Actual Size',
      'Cmd++: Zoom In',
      'Cmd+-: Zoom Out',
      'F11: Toggle Fullscreen'
    ];
    
    // You can add these to a help section if needed
    console.log('Available shortcuts:', shortcuts);
  };
  
  addKeyboardShortcuts();
});
