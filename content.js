(function () {
  // Prevent duplicate injections
  if (window.hasSpeedControllerInjected) return;
  window.hasSpeedControllerInjected = true;

  let currentSpeed = 1.0;

  // 1. Create the floating UI element
  const badge = document.createElement('div');
  badge.id = 'speed-controller-badge';
  badge.textContent = '1.0x';
  
  // Style the badge (High-tech, clean look)
  Object.assign(badge.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    zIndex: '999999',
    padding: '8px 12px',
    backgroundColor: 'rgba(28, 28, 30, 0.85)',
    color: '#00ff66',
    fontFamily: 'monospace',
    fontSize: '14px',
    fontWeight: 'bold',
    borderRadius: '6px',
    border: '1px solid #333',
    boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
    cursor: 'move',
    userSelect: 'none',
    backdropFilter: 'blur(4px)',
    transition: 'opacity 0.2s'
  });

  document.body.appendChild(badge);

  // 2. Make the badge draggable
  let isDragging = false;
  let offsetX, offsetY;

  badge.addEventListener('mousedown', (e) => {
    isDragging = true;
    offsetX = e.clientX - badge.getBoundingClientRect().left;
    offsetY = e.clientY - badge.getBoundingClientRect().top;
    badge.style.transition = 'none'; // Smooth out dragging
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    badge.style.left = `${e.clientX - offsetX}px`;
    badge.style.top = `${e.clientY - offsetY}px`;
    badge.style.right = 'auto'; // Override initial right placement
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    badge.style.transition = 'opacity 0.2s';
  });

  // 3. Speed Control Functions
  function updateSpeed(delta, absolute = null) {
    const video = document.querySelector('video');
    if (!video) return;

    if (absolute !== null) {
      currentSpeed = absolute;
    } else {
      currentSpeed = Math.max(0.1, Math.min(16.0, currentSpeed + delta)); 
      currentSpeed = parseFloat(currentSpeed.toFixed(1)); // Clean up JS floating point math
    }

    video.playbackRate = currentSpeed;
    badge.textContent = `${currentSpeed.toFixed(1)}x`;
    
    // Flash badge visually on update
    badge.style.borderColor = '#00ff66';
    setTimeout(() => badge.style.borderColor = '#333', 200);
  }

  // 4. Keyboard Event Listener
  document.addEventListener('keydown', (e) => {
    // Don't trigger if user is typing in an input field or textarea
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) || document.activeElement.isContentEditable) {
      return;
    }

    const key = e.key.toLowerCase();
    if (key === 'd') {
      updateSpeed(0.1);
    } else if (key === 's') {
      updateSpeed(-0.1);
    } else if (key === 'r') {
      updateSpeed(0, 1.0);
    }
  });

  // 5. Handle Video Reloads / Page changes / Dynamic DOM sources
  function resetSpeedController() {
    currentSpeed = 1.0;
    badge.textContent = '1.0x';
    const video = document.querySelector('video');
    if (video) {
      video.playbackRate = 1.0;
    }
  }

  // Listen for video element source changes (common on SPAs like YouTube)
  document.addEventListener('play', (e) => {
    if (e.target.tagName === 'VIDEO') {
      // If a new video starts or changes src, sync it to current badge speed
      // or swap to resetSpeedController() if you want a hard reset on change.
      e.target.playbackRate = currentSpeed; 
    }
  }, true);

  // Monitor URL/History changes for Single Page Apps (SPAs) to force a reset
  let lastUrl = location.href;
  new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      resetSpeedController();
    }
  }).observe(document, { subtree: true, childList: true });
})(); 
