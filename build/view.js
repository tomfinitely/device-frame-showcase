/******/ (() => { // webpackBootstrap
/*!*********************!*\
  !*** ./src/view.js ***!
  \*********************/
(function () {
  'use strict';

  function initDeviceFrames() {
    var viewports = document.querySelectorAll('.wp-block-device-frame-showcase .tdf-device-viewport');
    viewports.forEach(function (viewport) {
      // Scroll to top initially
      viewport.scrollTop = 0;

      // Optional: add a subtle scroll hint animation
      var image = viewport.querySelector('.tdf-image');
      if (!image) {
        return;
      }
      image.addEventListener('load', function () {
        if (viewport.scrollHeight > viewport.clientHeight) {
          viewport.classList.add('tdf-scrollable');
        }
      });

      // If already loaded
      if (image.complete && viewport.scrollHeight > viewport.clientHeight) {
        viewport.classList.add('tdf-scrollable');
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDeviceFrames);
  } else {
    initDeviceFrames();
  }
})();
/******/ })()
;
//# sourceMappingURL=view.js.map