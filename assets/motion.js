(function () {
  "use strict";

  var MOTION_CLASS = "js-motion";
  var REVEALED_CLASS = "is-revealed";
  var TARGET_SELECTOR =
    ".hero-section .cover-panel, section.section, .page-banner, .prose-card";
  var FAILSAFE_MS = 900;

  var root = document.documentElement;
  var observer = null;
  var failsafeTimer = null;
  var pending = [];
  var allTargets = [];
  var backupAttached = false;

  function getViewportHeight() {
    return window.innerHeight || (root ? root.clientHeight : 0) || 0;
  }

  function isInOrAboveViewport(el) {
    var vh = getViewportHeight();
    if (vh <= 0) {
      return true;
    }
    var rect = el.getBoundingClientRect();
    return rect.top < vh;
  }

  function removeBackupListeners() {
    if (!backupAttached) {
      return;
    }
    backupAttached = false;
    window.removeEventListener("scroll", onViewportChange);
    window.removeEventListener("resize", onViewportChange);
    window.removeEventListener("load", onViewportChange);
    window.removeEventListener("hashchange", onViewportChange);
    document.removeEventListener("site:langchange", onViewportChange);
  }

  function cleanupObserver() {
    if (observer) {
      try {
        observer.disconnect();
      } catch (_) {
        // Ignore disconnect errors
      }
      observer = null;
    }
    if (failsafeTimer !== null) {
      window.clearTimeout(failsafeTimer);
      failsafeTimer = null;
    }
    removeBackupListeners();
  }

  function revealTarget(el) {
    el.classList.add(REVEALED_CLASS);
    if (observer) {
      try {
        observer.unobserve(el);
      } catch (_) {
        // Ignore unobserve errors
      }
    }
    var idx = pending.indexOf(el);
    if (idx !== -1) {
      pending.splice(idx, 1);
    }
    if (pending.length === 0) {
      cleanupObserver();
    }
  }

  function revealVisiblePending() {
    try {
      for (var i = pending.length - 1; i >= 0; i--) {
        if (isInOrAboveViewport(pending[i])) {
          revealTarget(pending[i]);
        }
      }
    } catch (_) {
      disableMotion();
    }
  }

  function onViewportChange() {
    revealVisiblePending();
  }

  function disableMotion() {
    cleanupObserver();
    for (var i = 0; i < allTargets.length; i++) {
      try {
        allTargets[i].classList.add(REVEALED_CLASS);
      } catch (_) {
        // Ignore
      }
    }
    pending = [];
    if (root) {
      root.classList.remove(MOTION_CLASS);
    }
  }

  function init() {
    try {
      if (
        !root ||
        typeof window.matchMedia !== "function" ||
        !("IntersectionObserver" in window) ||
        typeof window.IntersectionObserver !== "function"
      ) {
        return;
      }

      var reducedMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );
      if (reducedMotionQuery.matches) {
        return;
      }

      var nodeList = document.querySelectorAll(TARGET_SELECTOR);
      if (!nodeList || nodeList.length === 0) {
        return;
      }

      if (getViewportHeight() <= 0) {
        return;
      }

      for (var i = 0; i < nodeList.length; i++) {
        allTargets.push(nodeList[i]);
        if (isInOrAboveViewport(nodeList[i])) {
          nodeList[i].classList.add(REVEALED_CLASS);
        } else {
          pending.push(nodeList[i]);
        }
      }

      root.classList.add(MOTION_CLASS);

      var onReducedMotionChange = function (event) {
        if ((event && event.matches) || reducedMotionQuery.matches) {
          disableMotion();
        }
      };

      if (typeof reducedMotionQuery.addEventListener === "function") {
        reducedMotionQuery.addEventListener("change", onReducedMotionChange);
      } else if (typeof reducedMotionQuery.addListener === "function") {
        reducedMotionQuery.addListener(onReducedMotionChange);
      }

      if (pending.length === 0) {
        return;
      }

      observer = new window.IntersectionObserver(
        function (entries) {
          try {
            for (var j = 0; j < entries.length; j++) {
              if (
                entries[j].isIntersecting ||
                entries[j].boundingClientRect.top < 0
              ) {
                revealTarget(entries[j].target);
              }
            }
          } catch (_) {
            disableMotion();
          }
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -8% 0px"
        }
      );

      for (var k = 0; k < pending.length; k++) {
        observer.observe(pending[k]);
      }

      backupAttached = true;
      window.addEventListener("scroll", onViewportChange, { passive: true });
      window.addEventListener("resize", onViewportChange, { passive: true });
      window.addEventListener("load", onViewportChange, { passive: true });
      window.addEventListener("hashchange", onViewportChange, { passive: true });
      document.addEventListener("site:langchange", onViewportChange);

      failsafeTimer = window.setTimeout(function () {
        failsafeTimer = null;
        revealVisiblePending();
      }, FAILSAFE_MS);
    } catch (_) {
      disableMotion();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
