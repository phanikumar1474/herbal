(function () {
  var WHATSAPP_NUMBER = '918885134153';

  var PRODUCT_DETAILS = {
    'f1-vanilla': {
      name: 'Formula 1 Nutritional Shake Mix – Vanilla',
      category: 'Meal Replacement',
      image: 'img/products/f1-vanilla.jpg',
      fbTitle: 'Formula 1',
      fbSub: 'Vanilla',
      shortDescription: 'A balanced meal-replacement shake with 9 g of high-quality protein, 19 vitamins and minerals, and fibre in every serving.',
      detailedDescription: 'Formula 1 Nutritional Shake Mix in classic Vanilla is crafted to replace a regular meal with calorie-controlled, nutrient-dense nutrition. With a Low Glycemic Index and quick preparation, it blends effortlessly with skimmed milk or ShakeMate® to support weight management and busy morning routines. Contains milk, soy, and oats.',
      benefits: [
        '9 g of high-quality protein per serving to help support lean muscle',
        '19 essential vitamins and minerals for daily nutritional balance',
        'Dietary fibre and Low Glycemic Index for steady, lasting satiety',
        'Quick and convenient to prepare as a nutritious daily shake'
      ]
    },
    'f1-dates-caramel': {
      name: 'Formula 1 Nutritional Shake Mix – Dates Caramel',
      category: 'Meal Replacement',
      image: 'img/products/f1-dates-caramel.jpg',
      fbTitle: 'Formula 1',
      fbSub: 'Dates Caramel',
      shortDescription: 'Rich Dates Caramel flavour crafted for Indian palates, delivering balanced protein, vitamins, minerals, and fibre.',
      detailedDescription: 'One of the newest flavours in the Formula 1 range, Dates Caramel brings a warm, indulgent taste inspired by Indian favourites while keeping calories in check. Each serving offers the same trusted Formula 1 nutritional profile to help you stay consistent with your daily wellness and weight-management goals.',
      benefits: [
        'Balanced blend of quality protein, essential vitamins, and minerals',
        'Includes dietary fibre to support healthy digestion and fullness',
        'Authentic Dates Caramel taste tailored for everyday enjoyment',
        'Ideal meal-replacement option for structured nutrition plans'
      ]
    },
    'f1-flavours': {
      name: 'Formula 1 – Kulfi, Rose Kheer, Mango, Chocolate & Strawberry',
      category: 'Meal Replacement',
      image: 'img/products/f1-flavours.jpg',
      fbTitle: 'Formula 1',
      fbSub: 'More flavours',
      shortDescription: 'Explore Formula 1 in Kulfi, Rose Kheer, Mango, Dutch Chocolate, and Strawberry across multiple pack sizes.',
      detailedDescription: 'Variety makes healthy habits easy to stick with. Alongside Vanilla and Dates Caramel, Formula 1 is available in classic Indian and international flavours including Kulfi, Rose Kheer, Mango, Dutch Chocolate, and Strawberry, in 500 g and select 750 g packs. Reach out to check which flavours are currently available at our center.',
      benefits: [
        'Wide choice of delicious flavours so your daily shake stays exciting',
        'Consistent Formula 1 nutrition with protein, fibre, vitamins, and minerals',
        'Suitable for weight management, fitness, and balanced breakfast plans',
        'Personal flavour and portion guidance available at JHA\'s Wellness Center'
      ]
    },
    'personalized-protein': {
      name: 'Personalized Protein Powder',
      category: 'Protein',
      image: 'img/products/personalized-protein.jpg',
      fbTitle: 'Protein',
      fbSub: 'Powder 200 g',
      shortDescription: 'A neutral-tasting whey and soy protein blend delivering 5 g of protein per serving to boost shakes, soups, and meals.',
      detailedDescription: 'Personalized Protein Powder (PPP) helps you tailor your daily protein intake to your body\'s needs without altering the taste of your food. Combining high-quality soy and whey protein, it mixes smoothly into Formula 1 shakes, beverages, soups, or everyday home-cooked meals.',
      benefits: [
        '5 g of complete soy and whey protein per serving',
        'Neutral flavour that blends seamlessly into shakes, soups, and meals',
        'Helps curb hunger between meals and support lean muscle maintenance',
        'Easy way to customize protein intake for your personal fitness goals'
      ]
    },
    'shakemate': {
      name: 'ShakeMate®',
      category: 'Protein',
      image: 'img/products/shakemate.jpg',
      fbTitle: 'ShakeMate®',
      fbSub: '500 g',
      shortDescription: 'A convenient 500 g protein shake mixer designed to blend with Formula 1 and water instead of skimmed milk.',
      detailedDescription: 'ShakeMate® is a milk-alternative mixer formulated specifically to pair with Formula 1 Nutritional Shake Mix and water. It gives your shake a smooth, creamy texture and extra protein while offering a practical option when skimmed milk is not on hand or you want a lighter daily shake base.',
      benefits: [
        'Convenient alternative to skimmed milk for preparing Formula 1 shakes',
        'Adds creamy taste and texture when mixed simply with water',
        'Supports daily protein intake as part of your shake routine',
        '500 g pack that is easy to store, measure, and carry'
      ]
    },
    'afresh': {
      name: 'Afresh Energy Drink Mix – Natural Lemon',
      category: 'Beverages',
      image: 'img/products/afresh.jpg',
      fbTitle: 'Afresh',
      fbSub: 'Natural Lemon 50 g',
      shortDescription: 'A light, zesty energy drink mix in Natural Lemon (50 g) to enjoy hot or cold any time of day.',
      detailedDescription: 'Afresh Energy Drink Mix – Natural Lemon is a refreshing, low-calorie beverage made with orange pekoe tea extract and natural caffeine to help you feel energized and focused. Enjoy it warm first thing in the morning or chilled as an afternoon pick-me-up instead of sugary drinks.',
      benefits: [
        'Gentle energy boost to help keep you alert and refreshed',
        'Crisp Natural Lemon flavour that tastes great hot or iced',
        'Light, low-calorie alternative to sugary teas, coffees, and sodas',
        'Compact 50 g pack for effortless daily hydration and refreshment'
      ]
    },
    'formula-2': {
      name: 'Formula 2 Multivitamin Mineral & Herbal Tablets Plus',
      category: 'Vitamins & Supplements',
      image: 'img/products/formula-2.jpg',
      fbTitle: 'Formula 2',
      fbSub: '90 tablets',
      shortDescription: 'Daily multivitamin, mineral, and herbal tablets in a 90-tablet pack to bridge everyday micronutrient gaps.',
      detailedDescription: 'Formula 2 Multivitamin Mineral & Herbal Tablets Plus provides a broad spectrum of essential vitamins, minerals, and selected herbs to complement your daily diet and Formula 1 shakes. Designed for everyday adult wellness, it helps support immune function, bone health, and overall vitality.',
      benefits: [
        'Comprehensive daily blend of essential vitamins, minerals, and herbs',
        'Helps fill nutritional gaps that modern busy diets can leave behind',
        'Pairs effectively with Formula 1 shakes for complete core nutrition',
        'Convenient 90-tablet bottle for consistent daily supplementation'
      ]
    },
    'cell-activator': {
      name: 'Cell Activator',
      category: 'Vitamins & Supplements',
      image: 'img/products/cell-activator.jpg',
      fbTitle: 'Cell Activator',
      fbSub: '60 tablets',
      shortDescription: 'A 60-tablet daily supplement formulated to support cellular energy production and nutrient absorption.',
      detailedDescription: 'Cell Activator from the Herbalife Vitamins & Supplements range is designed to work alongside your core nutrition plan. With targeted micronutrients and botanicals, it helps support cellular energy metabolism and helps your body make better use of the nutrients you consume every day.',
      benefits: [
        'Supports cellular energy production and daily vitality',
        'Aids effective absorption and utilization of daily nutrients',
        'Complements Formula 1 and Formula 2 in a balanced wellness routine',
        'Easy-to-take 60-tablet pack for steady everyday support'
      ]
    },
    'skin-body': {
      name: 'Skin & Body Care Range',
      category: 'Skin & Body Care',
      image: 'img/products/skin-body.jpg',
      fbTitle: 'Skin Care',
      fbSub: 'Herbalife range',
      shortDescription: 'Science-backed skin and body care uniting classical Ayurveda botanicals with carefully researched ingredients.',
      detailedDescription: 'Herbalife\'s Skin & Body Care Range, including the Vritilife collection, blends time-tested Ayurvedic botanicals with modern skincare science. From gentle facial cleansers to nourishing daily care essentials, these formulas help cleanse, hydrate, and maintain healthy-looking, radiant skin.',
      benefits: [
        'Combines classical Ayurveda ingredients with scientific formulation',
        'Gentle daily cleansing and nourishment for fresh, balanced skin',
        'Supports healthy skin hydration and natural radiance',
        'Personal skincare recommendations available via WhatsApp'
      ]
    }
  };

  var supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS || !window.CSS.supports || !window.CSS.supports('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    var probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS && window.CSS.supports && window.CSS.supports('overlay', 'auto') && canTransitionDisplay());
  }

  function buildWhatsAppUrl(productName) {
    var message = "Hello, I'm interested in " + productName + " from JHA'S WELLNESS. Please share more details.";
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function initModal() {
    var modal = document.getElementById('product-modal');
    if (!modal || typeof modal.showModal !== 'function') return;

    var closeBtn = document.getElementById('pmodal-close');
    var mediaEl = document.getElementById('pmodal-media');
    var imgEl = document.getElementById('pmodal-img');
    var fbTitleEl = document.getElementById('pmodal-fb-title');
    var fbSubEl = document.getElementById('pmodal-fb-sub');
    var tagEl = document.getElementById('pmodal-tag');
    var titleEl = document.getElementById('pmodal-title');
    var shortEl = document.getElementById('pmodal-short');
    var descEl = document.getElementById('pmodal-desc');
    var benefitsEl = document.getElementById('pmodal-benefits');
    var waEl = document.getElementById('pmodal-wa');
    var scrollEl = modal.querySelector('.pmodal-scroll');
    var isClosing = false;

    if (imgEl && mediaEl) {
      imgEl.addEventListener('error', function () {
        mediaEl.classList.add('nf');
        imgEl.style.display = 'none';
      });
    }

    function openProductModal(productId) {
      var product = PRODUCT_DETAILS[productId];
      if (!product) return;

      isClosing = false;
      modal.removeAttribute('data-closing');

      if (mediaEl && imgEl) {
        mediaEl.classList.remove('nf');
        imgEl.style.display = '';
        imgEl.alt = product.name;
        imgEl.src = product.image;
      }
      if (fbTitleEl) fbTitleEl.textContent = product.fbTitle;
      if (fbSubEl) fbSubEl.textContent = product.fbSub;
      if (tagEl) tagEl.textContent = product.category;
      if (titleEl) titleEl.textContent = product.name;
      if (shortEl) shortEl.textContent = product.shortDescription;
      if (descEl) descEl.textContent = product.detailedDescription;

      if (benefitsEl) {
        benefitsEl.textContent = '';
        product.benefits.forEach(function (benefit) {
          var li = document.createElement('li');
          li.textContent = benefit;
          benefitsEl.appendChild(li);
        });
      }

      if (waEl) {
        waEl.href = buildWhatsAppUrl(product.name);
        waEl.setAttribute('aria-label', "I'm interested in " + product.name + ' on WhatsApp');
      }

      if (scrollEl) {
        scrollEl.scrollTop = 0;
      }

      if (!modal.open) {
        modal.showModal();
      }
    }

    function closeProductModal() {
      if (!modal.open || isClosing) return;

      if (supportsTopLayerExit()) {
        modal.close();
        return;
      }

      isClosing = true;
      modal.setAttribute('data-closing', '');
      var animations = typeof modal.getAnimations === 'function' ? modal.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        Promise.race([
          Promise.allSettled(animations.map(function (a) { return a.finished; })),
          new Promise(function (resolve) { setTimeout(resolve, 600); })
        ]).then(function () {
          if (!modal.hasAttribute('data-closing')) return;
          modal.removeAttribute('data-closing');
          isClosing = false;
          if (modal.open) modal.close();
        });
      } else {
        modal.removeAttribute('data-closing');
        isClosing = false;
        modal.close();
      }
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeProductModal);
    }

    modal.addEventListener('cancel', function (event) {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeProductModal();
      }
    });

    modal.addEventListener('close', function () {
      isClosing = false;
      modal.removeAttribute('data-closing');
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      var pressedOutside = false;
      var isOutside = function (event) {
        var rect = modal.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      modal.addEventListener('pointerdown', function (event) {
        pressedOutside = isOutside(event);
      });
      modal.addEventListener('pointerup', function (event) {
        if (pressedOutside && isOutside(event)) {
          closeProductModal();
        }
        pressedOutside = false;
      });
    }

    var grid = document.getElementById('pgrid');
    if (grid) {
      grid.addEventListener('click', function (event) {
        var btn = event.target.closest('.pview');
        if (!btn) return;
        var productId = btn.dataset.productId;
        if (productId) {
          openProductModal(productId);
        }
      });
    }
  }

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
    initModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
