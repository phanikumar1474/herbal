(function () {
  function init() {
    var grid = document.getElementById('pgrid');
    if (!grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.pcard'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('.pchips button'));
    var countEl = document.getElementById('pcount');
    var emptyEl = document.getElementById('pempty');
    var resetBtn = document.getElementById('preset');
    var activeCategory = 'all';

    cards.forEach(function (card) {
      var imgBox = card.querySelector('.pimg');
      var img = imgBox ? imgBox.querySelector('img') : null;
      if (img && imgBox) {
        var showFallback = function () {
          imgBox.classList.add('nf');
          img.remove();
        };
        img.addEventListener('error', showFallback);
        if (img.complete && img.naturalWidth === 0) {
          showFallback();
        }
      }
    });

    function revealCard(card, delayMs) {
      card.classList.remove('p-wait');
      card.style.setProperty('--d', (delayMs || 0) + 'ms');
      card.classList.remove('p-in');
      void card.offsetWidth;
      card.classList.add('p-in');
    }

    var observer = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(function (entries) {
          var batchIndex = 0;
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            revealCard(entry.target, batchIndex * 65);
            batchIndex++;
            observer.unobserve(entry.target);
          });
        }, { threshold: 0.08 })
      : null;

    if (observer) {
      cards.forEach(function (card) {
        card.classList.add('p-wait');
        observer.observe(card);
      });
    }

    function setCategory(nextCat) {
      activeCategory = nextCat;
      chips.forEach(function (btn) {
        var on = btn.dataset.c === activeCategory;
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-pressed', String(on));
      });
    }

    function run(animateReveal) {
      var visibleCount = 0;

      cards.forEach(function (card) {
        var ok = activeCategory === 'all' || (card.dataset.c || 'all') === activeCategory;
        card.hidden = !ok;
        card.style.display = ok ? '' : 'none';
        if (ok) {
          if (animateReveal) {
            if (observer) observer.unobserve(card);
            revealCard(card, visibleCount * 55);
          }
          visibleCount++;
        }
      });

      if (countEl) {
        countEl.textContent = 'Showing ' + visibleCount + ' of ' + cards.length + ' products';
      }
      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
        emptyEl.style.display = visibleCount > 0 ? 'none' : '';
      }
    }

    chips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setCategory(btn.dataset.c || 'all');
        run(true);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        setCategory('all');
        run(true);
      });
    }

    run(!observer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
