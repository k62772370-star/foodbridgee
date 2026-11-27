/**
 * FOOD BRIDGE - REDISTRIBUTION PLATFORM
 * Core Application Engine & Data Controller
 * Multi-Page Vanilla JavaScript Implementation (Production Quality)
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. SEED DATA & LOCALSTORAGE INITIALIZATION
  // =========================================================================

  const INITIAL_FOOD_LISTINGS = [
    {
      id: 'fb-101',
      title: 'Royal Rajasthani Thali & Paneer Combos',
      restaurant: 'The Grand Heritage Thali',
      category: 'Indian Meals',
      quantity: '40 Packed Meals (Serves 40-45)',
      location: 'Vaishali Nagar, Jaipur',
      prepTime: 'Today, 6:00 PM',
      deadline: 'Today by 10:30 PM',
      status: 'Available',
      description: 'Untouched, freshly prepared banquet meals including Paneer Butter Masala, Dal Baati Churma, steamed basmati rice, chapattis, and gulab jamun in sealed food-grade containers.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
      tags: ['100% Pure Veg', 'Hot Packed', 'Ready for Pickup'],
      contactPhone: '+91 98290 12345'
    },
    {
      id: 'fb-102',
      title: 'Artisanal Multigrain Sourdough & Croissants',
      restaurant: 'Bakehouse 43 Artisan Bakery',
      category: 'Bakery & Bread',
      quantity: '22 Loaves & 35 Fresh Pastries',
      location: 'C-Scheme, Jaipur',
      prepTime: 'Today, 3:30 PM',
      deadline: 'Today by 9:30 PM',
      status: 'Available',
      description: 'Day-end surplus from artisanal batch. Fresh whole wheat sourdough loaves, butter croissants, multigrain rolls, and herb focaccia bread safely wrapped in bakery paper bags.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80',
      tags: ['Fresh Baked', 'Vegetarian', 'Dry Storage'],
      contactPhone: '+91 98290 67890'
    },
    {
      id: 'fb-103',
      title: 'Farm Fresh Organic Vegetable & Fruit Crates',
      restaurant: 'Green Harvest Farmer Market',
      category: 'Fruits & Vegetables',
      quantity: '8 Crates (~55 kg Fresh Produce)',
      location: 'Mansarovar, Jaipur',
      prepTime: 'Harvested Today Morning',
      deadline: 'Today by 8:45 PM',
      status: 'Available',
      description: 'Nutritious surplus produce including crisp spinach, cauliflower, carrots, ripe tomatoes, sweet bananas, and crisp apples. Checked for high freshness.',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=700&q=80',
      tags: ['Organic', 'High Nutrition', 'Immediate Sorting'],
      contactPhone: '+91 98291 22334'
    },
    {
      id: 'fb-104',
      title: 'Dal Makhani, Dum Biryani & Butter Naan Boxes',
      restaurant: 'Saffron Courtyard Restaurant',
      category: 'Indian Meals',
      quantity: '35 Full Portions',
      location: 'Malviya Nagar, Jaipur',
      prepTime: 'Today, 7:15 PM',
      deadline: 'Today by 11:00 PM',
      status: 'Available',
      description: 'Slow-cooked Punjabi Dal Makhani paired with Fragrant Vegetable Dum Biryani, fresh tandoori roti and salad boxes prepared for an evening corporate gathering.',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
      tags: ['Pure Veg', 'Sealed Trays', 'Hot & Fresh'],
      contactPhone: '+91 98292 44556'
    },
    {
      id: 'fb-105',
      title: 'Pasteurised Milk & Unopened Juice Cartons',
      restaurant: 'Metro Mart Regional Depot',
      category: 'Packaged Food',
      quantity: '60 Tetra Paks (1L each)',
      location: 'Jagatpura, Jaipur',
      prepTime: 'Chilled Storage Stock',
      deadline: 'Tomorrow by 12:00 PM',
      status: 'Available',
      description: 'Surplus unopened 1L whole milk and mixed fruit juice tetra paks with minimum 15 days shelf life before expiration. Stored in climate-controlled coolers.',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=700&q=80',
      tags: ['Tetra Pak', 'Sealed', 'Refrigerated'],
      contactPhone: '+91 98293 88990'
    },
    {
      id: 'fb-106',
      title: 'Crisp Assorted Evening Samosas & Kachoris',
      restaurant: 'Jaipur Sweet Delights & Snacks',
      category: 'Snacks & Beverages',
      quantity: '85 Pieces with Sweet & Mint Chutneys',
      location: 'Tonk Road, Jaipur',
      prepTime: 'Today, 5:45 PM',
      deadline: 'Today by 9:00 PM',
      status: 'Available',
      description: 'Freshly fried hot potato samosas and onion pyaaz kachoris with sealed mint chutney and date-tamarind dip tubs. Ideal for community evening meal distribution.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80',
      tags: ['Pure Veg', 'Hot Snack', 'Immediate Collection'],
      contactPhone: '+91 98294 11223'
    }
  ];

  const INITIAL_NGOS = [
    {
      id: 'ngo-001',
      name: 'Aahaar Hunger Relief Foundation',
      regNo: 'RJ/2021/019284',
      person: 'Dr. Ramesh Sharma',
      email: 'ramesh@aahaarfoundation.org',
      phone: '+91 98290 55443',
      city: 'Malviya Nagar & Sanganer',
      address: 'Plot 45, Near Apex Circle, Malviya Nagar, Jaipur',
      desc: 'Dedicated to distributing evening meals to night shelters, daily wage workers, and government hospital attendant sheds.',
      cause: 'Hunger Relief',
      vehicle: 'Insulated Van / Auto (Large 50+ Meals)'
    },
    {
      id: 'ngo-002',
      name: 'Seva Sankalp Child Welfare Society',
      regNo: 'RJ/2019/008472',
      person: 'Pooja Shekhawat',
      email: 'contact@sevasankalp.in',
      phone: '+91 98291 99887',
      city: 'Vaishali Nagar & Ajmer Road',
      address: '12-B, Queens Road, Vaishali Nagar, Jaipur',
      desc: 'Runs 3 learning centers and evening nutrition drives for underprivileged children and street communities.',
      cause: 'Children & Orphanages',
      vehicle: 'Two-Wheeler with Delivery Box (10-25 Meals)'
    },
    {
      id: 'ngo-003',
      name: 'Vridh Seva Ashram Trust',
      regNo: 'RJ/2020/034912',
      person: 'Manoj Goswami',
      email: 'help@vridhsevajaipur.org',
      phone: '+91 98292 33445',
      city: 'Mansarovar & Gopalpura',
      address: 'Sector 7, Near Technology Park, Mansarovar, Jaipur',
      desc: 'Provides free residential care, wholesome pure vegetarian nutrition, and geriatric palliative support.',
      cause: 'Elderly Care',
      vehicle: 'Insulated Van / Auto (Large 50+ Meals)'
    }
  ];

  const INITIAL_REQUESTS = [
    {
      listingId: 'fb-104',
      foodTitle: 'Dal Makhani & Dum Biryani Boxes',
      restaurant: 'Saffron Courtyard Restaurant',
      ngoName: 'Aahaar Hunger Relief Foundation',
      contactPerson: 'Dr. Ramesh Sharma',
      phone: '+91 98290 55443',
      pickupEta: 'Within 45 mins',
      timestamp: 'Today, 7:45 PM',
      status: 'Dispatched (Demo)'
    }
  ];

  // Helper storage getters/setters
  function getListings() {
    try {
      const data = localStorage.getItem('foodbridge_listings');
      return data ? JSON.parse(data) : INITIAL_FOOD_LISTINGS;
    } catch (e) {
      return INITIAL_FOOD_LISTINGS;
    }
  }

  function saveListings(listings) {
    try {
      localStorage.setItem('foodbridge_listings', JSON.stringify(listings));
    } catch (e) {
      console.error('Storage error:', e);
    }
  }

  function getNGOs() {
    try {
      const data = localStorage.getItem('foodbridge_ngos');
      return data ? JSON.parse(data) : INITIAL_NGOS;
    } catch (e) {
      return INITIAL_NGOS;
    }
  }

  function saveNGOs(ngos) {
    try {
      localStorage.setItem('foodbridge_ngos', JSON.stringify(ngos));
    } catch (e) {
      console.error('Storage error:', e);
    }
  }

  function getRequests() {
    try {
      const data = localStorage.getItem('foodbridge_requests');
      return data ? JSON.parse(data) : INITIAL_REQUESTS;
    } catch (e) {
      return INITIAL_REQUESTS;
    }
  }

  function saveRequests(requests) {
    try {
      localStorage.setItem('foodbridge_requests', JSON.stringify(requests));
    } catch (e) {
      console.error('Storage error:', e);
    }
  }

  // Initialize storage if missing
  if (!localStorage.getItem('foodbridge_listings')) {
    saveListings(INITIAL_FOOD_LISTINGS);
  }
  if (!localStorage.getItem('foodbridge_ngos')) {
    saveNGOs(INITIAL_NGOS);
  }
  if (!localStorage.getItem('foodbridge_requests')) {
    saveRequests(INITIAL_REQUESTS);
  }

  // =========================================================================
  // 2. TOAST NOTIFICATION ENGINE
  // =========================================================================
  function showToast(message, type = 'info', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-solid fa-circle-info';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    if (type === 'error') iconClass = 'fa-solid fa-triangle-exclamation';

    toast.innerHTML = `
      <i class="${iconClass}"></i>
      <div style="flex-grow:1; line-height: 1.4;">${message}</div>
      <button type="button" aria-label="Close" style="background:none; border:none; color:inherit; cursor:pointer; opacity:0.7; font-size:1rem; padding:0 0 0 8px;">&times;</button>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    const closeBtn = toast.querySelector('button');
    if (closeBtn) {
      closeBtn.onclick = () => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 350);
      };
    }

    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 350);
      }
    }, duration);
  }

  // =========================================================================
  // 3. GLOBAL NAVIGATION, MOBILE DRAWER & ACTIVE LINK ROUTING
  // =========================================================================
  function initGlobalNav() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileOverlay = document.getElementById('mobile-drawer-overlay');
    const mobileClose = document.getElementById('mobile-drawer-close');

    function openDrawer() {
      if (mobileDrawer) mobileDrawer.classList.add('active');
      if (mobileOverlay) mobileOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      if (mobileDrawer) mobileDrawer.classList.remove('active');
      if (mobileOverlay) mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
    if (mobileClose) mobileClose.addEventListener('click', closeDrawer);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeDrawer);

    // Sticky Navbar Scroll Elevation
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      const handleScroll = () => {
        if (window.scrollY > 20) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 350) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      }, { passive: true });

      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Highlight Active Link based on current pathname
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (
        href &&
        (href === currentPath ||
          (currentPath === '' && href === 'index.html') ||
          ((currentPath === 'ngo-register.html' || currentPath === 'join-as-ngo.html') &&
            (href === 'ngo-register.html' || href === 'join-as-ngo.html')))
      ) {
        link.classList.add('active');
      }
    });

    // Newsletter subscription form
    const newsletterForms = document.querySelectorAll('.newsletter-form, #footer-newsletter-form');
    newsletterForms.forEach(form => {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput && emailInput.value.trim()) {
          showToast(`Thank you! ${emailInput.value.trim()} is now subscribed to Food Bridge updates.`, 'success');
          emailInput.value = '';
        }
      });
    });
  }

  // =========================================================================
  // 4. MODALS (DETAILS & REQUEST FOOD)
  // =========================================================================
  let currentActiveListing = null;

  function openFoodDetailsModal(listingId) {
    const listings = getListings();
    const item = listings.find(l => l.id === listingId);
    if (!item) return;

    currentActiveListing = item;
    const modal = document.getElementById('food-details-modal');
    if (!modal) return;

    const img = document.getElementById('modal-food-img');
    if (img) img.src = item.image;

    const title = document.getElementById('modal-food-title');
    if (title) title.textContent = item.title;

    const cat = document.getElementById('modal-food-category');
    if (cat) cat.textContent = item.category;

    const rest = document.getElementById('modal-food-restaurant');
    if (rest) rest.textContent = item.restaurant;

    const qty = document.getElementById('modal-food-quantity');
    if (qty) qty.textContent = item.quantity;

    const loc = document.getElementById('modal-food-location');
    if (loc) loc.textContent = item.location;

    const prep = document.getElementById('modal-food-preptime');
    if (prep) prep.textContent = item.prepTime;

    const dead = document.getElementById('modal-food-deadline');
    if (dead) dead.textContent = item.deadline;

    const desc = document.getElementById('modal-food-desc');
    if (desc) desc.textContent = item.description;

    const statusBadge = document.getElementById('modal-food-status');
    if (statusBadge) {
      statusBadge.textContent = item.status;
      statusBadge.className = `badge ${item.status === 'Available' ? 'badge-available' : 'badge-requested'}`;
    }

    const tagsContainer = document.getElementById('modal-food-tags');
    if (tagsContainer && item.tags) {
      tagsContainer.innerHTML = item.tags.map(t => `<span class="badge badge-green">${t}</span>`).join(' ');
    }

    const requestBtn = document.getElementById('modal-request-cta');
    if (requestBtn) {
      if (item.status === 'Requested') {
        requestBtn.disabled = true;
        requestBtn.textContent = 'Already Reserved by NGO';
        requestBtn.className = 'btn btn-outline';
      } else {
        requestBtn.disabled = false;
        requestBtn.textContent = 'Request This Food Donation';
        requestBtn.className = 'btn btn-primary';
        requestBtn.onclick = function () {
          closeModal('food-details-modal');
          openFoodRequestModal(item.id);
        };
      }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function openFoodRequestModal(listingId) {
    const listings = getListings();
    const item = listings.find(l => l.id === listingId);
    if (!item) return;

    currentActiveListing = item;
    const modal = document.getElementById('food-request-modal');
    if (!modal) return;

    const name = document.getElementById('req-modal-food-name');
    if (name) name.textContent = item.title;

    const rest = document.getElementById('req-modal-restaurant');
    if (rest) rest.textContent = item.restaurant;

    const qty = document.getElementById('req-modal-qty');
    if (qty) qty.textContent = item.quantity;

    const dead = document.getElementById('req-modal-deadline');
    if (dead) dead.textContent = item.deadline;

    const loc = document.getElementById('req-modal-location');
    if (loc) loc.textContent = item.location;

    // Reset ETA quick chips
    const etaChips = modal.querySelectorAll('.eta-chip');
    etaChips.forEach(c => c.classList.remove('active'));

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function setupModalListeners() {
    // Close on backdrop or .modal-close-btn or .modal-cancel-btn
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', function (e) {
        if (e.target === this) {
          this.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    document.querySelectorAll('.modal-close-btn, .modal-cancel-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const modal = this.closest('.modal-overlay');
        if (modal) {
          modal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
        document.body.style.overflow = '';
      }
    });

    // Handle Quick ETA suggestion chips in Request Food modal
    document.querySelectorAll('.eta-chip').forEach(chip => {
      chip.addEventListener('click', function () {
        const parent = this.closest('.modal-body') || document;
        const etaInput = parent.querySelector('#req-eta');
        const siblingChips = parent.querySelectorAll('.eta-chip');
        siblingChips.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        if (etaInput) {
          etaInput.value = this.getAttribute('data-eta') || this.textContent.trim();
        }
      });
    });

    // Handle Request Food Submission
    const reqForm = document.getElementById('ngo-request-form');
    if (reqForm) {
      reqForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!currentActiveListing) return;

        const ngoName = document.getElementById('req-ngo-name').value.trim();
        const contactPerson = document.getElementById('req-contact-person').value.trim();
        const phone = document.getElementById('req-phone').value.trim();
        const pickupEta = document.getElementById('req-eta').value.trim();
        const notes = document.getElementById('req-notes') ? document.getElementById('req-notes').value.trim() : '';

        if (!ngoName || !contactPerson || !phone || !pickupEta) {
          showToast('Please fill out all required fields to submit your request.', 'error');
          return;
        }

        // Update listing status in localStorage
        const listings = getListings();
        const itemIdx = listings.findIndex(l => l.id === currentActiveListing.id);
        if (itemIdx > -1) {
          listings[itemIdx].status = 'Requested';
          listings[itemIdx].requestedBy = {
            ngoName,
            contactPerson,
            phone,
            pickupEta,
            notes,
            requestedAt: new Date().toISOString()
          };
          saveListings(listings);
        }

        // Store request log in localStorage
        const reqLogs = getRequests();
        reqLogs.unshift({
          listingId: currentActiveListing.id,
          foodTitle: currentActiveListing.title,
          restaurant: currentActiveListing.restaurant,
          ngoName,
          contactPerson,
          phone,
          pickupEta,
          timestamp: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'Dispatched (Demo)'
        });
        saveRequests(reqLogs);

        closeModal('food-request-modal');
        showToast(`Success! Surplus meal reserved for "${currentActiveListing.title}". Coordinating with ${currentActiveListing.restaurant}.`, 'success', 5000);

        // Refresh views if present
        if (typeof renderMarketplace === 'function') renderMarketplace();
        if (typeof renderFeaturedListings === 'function') renderFeaturedListings();
        if (typeof renderNgoFoodHub === 'function') renderNgoFoodHub();
        if (typeof renderNgoRequestsLog === 'function') renderNgoRequestsLog();
      });
    }
  }

  // =========================================================================
  // 5. FOOD CARD GENERATION UTILITY (PREMIUM DESIGN)
  // =========================================================================
  function createFoodCardHTML(item) {
    const isAvailable = item.status === 'Available';
    const statusClass = isAvailable ? 'badge-available' : 'badge-requested';
    const tag = (item.tags && item.tags[0]) ? item.tags[0] : 'Pure Veg';

    return `
      <div class="food-card reveal-on-scroll" data-id="${item.id}" data-category="${item.category}" data-location="${item.location}">
        <div class="food-img-container">
          <img src="${item.image}" alt="${item.title}" class="food-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80'">
          <div class="food-badge-overlay">
            <span class="badge badge-orange">${item.category}</span>
            <span class="badge badge-green"><i class="fa-solid fa-leaf"></i> ${tag}</span>
          </div>
          <div class="food-status-tag">
            <span class="badge ${statusClass}">
              <i class="fa-solid ${isAvailable ? 'fa-circle-check' : 'fa-clock'}"></i> ${item.status}
            </span>
          </div>
        </div>
        <div class="food-card-body">
          <div class="food-restaurant-meta">
            <span class="restaurant-name"><i class="fa-solid fa-store"></i> ${item.restaurant}</span>
            <span class="demo-pill">DEMO DATA</span>
          </div>
          <h3 class="food-card-title">${item.title}</h3>
          <p class="food-description-snippet">${item.description}</p>
          <div class="food-details-list">
            <div class="detail-row">
              <span><i class="fa-solid fa-box-archive"></i> Quantity</span>
              <span>${item.quantity}</span>
            </div>
            <div class="detail-row">
              <span><i class="fa-solid fa-location-dot"></i> Location</span>
              <span>${item.location}</span>
            </div>
            <div class="detail-row">
              <span><i class="fa-regular fa-clock"></i> Pickup By</span>
              <span class="text-orange" style="font-weight: 700;">${item.deadline}</span>
            </div>
          </div>
          <div class="food-card-actions">
            <button type="button" class="btn btn-outline btn-sm btn-view-details" onclick="window.FoodBridge.openDetails('${item.id}')">
              <i class="fa-regular fa-eye"></i> Details
            </button>
            ${isAvailable ? `
              <button type="button" class="btn btn-primary btn-sm btn-request-food" onclick="window.FoodBridge.openRequest('${item.id}')">
                <i class="fa-solid fa-hand-holding-heart"></i> Request Food
              </button>
            ` : `
              <button type="button" class="btn btn-outline btn-sm" disabled style="opacity:0.65; cursor:not-allowed;">
                <i class="fa-solid fa-check-double"></i> Reserved
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 6. HOMEPAGE SPECIFICS (INDEX.HTML)
  // =========================================================================
  function initHomePage() {
    renderFeaturedListings();
    initFAQ();
    initAnimatedCounters();
    initHeroLiveTicker();
  }

  function renderFeaturedListings() {
    const container = document.getElementById('featured-food-grid');
    if (!container) return;

    const listings = getListings();
    const featured = listings.slice(0, 3);

    if (featured.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-bowl-food empty-state-icon"></i>
          <h3>No Listings Currently Available</h3>
          <p>Check back shortly or register surplus food from your kitchen.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = featured.map(createFoodCardHTML).join('');
    initScrollReveal();
  }

  // Rotating Live Demo Activity Feed Ticker
  function initHeroLiveTicker() {
    const tickerEl = document.getElementById('hero-live-ticker-text');
    if (!tickerEl) return;

    const demoActivities = [
      'Saffron Courtyard listed 35 portions of Dum Biryani (Malviya Nagar) • 3m ago',
      'The Grand Heritage Thali posted 40 Royal Rajasthani Meals (Vaishali Nagar) • 7m ago',
      'Bakehouse 43 listed 22 Multigrain Sourdough Loaves & Croissants (C-Scheme) • 11m ago',
      'Smile Uplift Kitchen claimed 40 meal packets for night shelter • 16m ago',
      'Metro Mart Regional Depot listed 60 Milk & Juice Cartons (Jagatpura) • 22m ago',
      'Jaipur Sweet Delights listed 85 Fresh Samosas with Chutney (Tonk Road) • 28m ago'
    ];

    let currentIdx = 0;
    tickerEl.textContent = demoActivities[0];

    setInterval(() => {
      tickerEl.style.opacity = '0';
      tickerEl.style.transform = 'translateY(6px)';
      setTimeout(() => {
        currentIdx = (currentIdx + 1) % demoActivities.length;
        tickerEl.textContent = demoActivities[currentIdx];
        tickerEl.style.opacity = '1';
        tickerEl.style.transform = 'translateY(0)';
      }, 350);
    }, 4500);
  }

  // =========================================================================
  // 7. EXPLORE FOOD MARKETPLACE (EXPLORE-FOOD.HTML)
  // =========================================================================
  let currentCategoryFilter = 'all';
  let currentLocationFilter = 'all';
  let currentStatusFilter = 'all';
  let currentSearchQuery = '';
  let currentSortBy = 'deadline';

  function initExploreFoodPage() {
    setupFilterListeners();
    renderMarketplace();
  }

  function setupFilterListeners() {
    const searchInput = document.getElementById('food-search-input');
    const searchClear = document.getElementById('food-search-clear');

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        currentSearchQuery = e.target.value.toLowerCase().trim();
        if (searchClear) {
          searchClear.style.display = currentSearchQuery ? 'inline-flex' : 'none';
        }
        renderMarketplace();
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        currentSearchQuery = '';
        this.style.display = 'none';
        searchInput.focus();
        renderMarketplace();
      });
    }

    const pills = document.querySelectorAll('.cat-pill');
    pills.forEach(pill => {
      pill.addEventListener('click', function () {
        pills.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        currentCategoryFilter = this.getAttribute('data-category') || 'all';
        renderMarketplace();
      });
    });

    const locationSelect = document.getElementById('filter-location');
    if (locationSelect) {
      locationSelect.addEventListener('change', function (e) {
        currentLocationFilter = e.target.value;
        renderMarketplace();
      });
    }

    const statusSelect = document.getElementById('filter-status');
    if (statusSelect) {
      statusSelect.addEventListener('change', function (e) {
        currentStatusFilter = e.target.value;
        renderMarketplace();
      });
    }

    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
      sortSelect.addEventListener('change', function (e) {
        currentSortBy = e.target.value;
        renderMarketplace();
      });
    }

    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest('#btn-reset-filters')) {
        currentCategoryFilter = 'all';
        currentLocationFilter = 'all';
        currentStatusFilter = 'all';
        currentSearchQuery = '';
        currentSortBy = 'deadline';

        if (searchInput) searchInput.value = '';
        if (searchClear) searchClear.style.display = 'none';
        if (locationSelect) locationSelect.value = 'all';
        if (statusSelect) statusSelect.value = 'all';
        if (sortSelect) sortSelect.value = 'deadline';

        pills.forEach(p => {
          if (p.getAttribute('data-category') === 'all') p.classList.add('active');
          else p.classList.remove('active');
        });

        renderMarketplace();
      }
    });
  }

  function renderMarketplace() {
    const grid = document.getElementById('marketplace-food-grid');
    const countDisplay = document.getElementById('marketplace-count');
    if (!grid) return;

    let listings = getListings();

    if (currentSearchQuery) {
      listings = listings.filter(item => {
        return (
          item.title.toLowerCase().includes(currentSearchQuery) ||
          item.restaurant.toLowerCase().includes(currentSearchQuery) ||
          item.location.toLowerCase().includes(currentSearchQuery) ||
          item.category.toLowerCase().includes(currentSearchQuery) ||
          item.description.toLowerCase().includes(currentSearchQuery)
        );
      });
    }

    if (currentCategoryFilter !== 'all') {
      listings = listings.filter(item => item.category === currentCategoryFilter);
    }

    if (currentLocationFilter !== 'all') {
      listings = listings.filter(item => item.location.includes(currentLocationFilter));
    }

    if (currentStatusFilter !== 'all') {
      listings = listings.filter(item => item.status === currentStatusFilter);
    }

    if (currentSortBy === 'newest') {
      listings.reverse();
    } else if (currentSortBy === 'status') {
      listings.sort((a, b) => a.status.localeCompare(b.status));
    } else if (currentSortBy === 'quantity') {
      listings.sort((a, b) => parseInt(b.quantity) - parseInt(a.quantity));
    }

    if (countDisplay) {
      countDisplay.innerHTML = `Showing <strong>${listings.length}</strong> available listings`;
    }

    if (listings.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-magnifying-glass empty-state-icon"></i>
          <h3>No Matching Food Listings Found</h3>
          <p>Try adjusting your search query, clearing category filters, or selecting a different Jaipur neighborhood.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-filters">
            <i class="fa-solid fa-rotate-left"></i> Reset All Filters
          </button>
        </div>
      `;
      return;
    }

    grid.innerHTML = listings.map(createFoodCardHTML).join('');
    initScrollReveal();
  }

  // =========================================================================
  // 8. RESTAURANT DONATION FORM & LIVE PREVIEW (DONATE-FOOD.HTML)
  // =========================================================================
  function initDonatePage() {
    const form = document.getElementById('restaurant-donation-form');
    if (!form) return;

    let selectedImageUrl = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80';
    const presetOptions = document.querySelectorAll('.preset-img-option');
    const customImgInput = document.getElementById('donate-custom-img');

    // Live preview elements
    const prevTitle = document.getElementById('preview-card-title');
    const prevRest = document.getElementById('preview-card-restaurant');
    const prevCat = document.getElementById('preview-card-category');
    const prevQty = document.getElementById('preview-card-qty');
    const prevLoc = document.getElementById('preview-card-location');
    const prevDead = document.getElementById('preview-card-deadline');
    const prevDesc = document.getElementById('preview-card-desc');
    const prevImg = document.getElementById('preview-card-img');
    const prevTag = document.getElementById('preview-card-tag');

    function updateLivePreview() {
      const restVal = document.getElementById('donate-restaurant-name').value.trim() || 'Your Kitchen Name';
      const foodVal = document.getElementById('donate-food-name').value.trim() || 'Wholesome Surplus Meal Title';
      const catVal = document.getElementById('donate-category').value || 'Indian Meals';
      const qtyVal = document.getElementById('donate-quantity').value.trim() || '30 Packed Portions';
      const locVal = document.getElementById('donate-address').value.trim() || 'Jaipur Locality';
      const deadVal = document.getElementById('donate-deadline').value.trim() || 'Today by 10:30 PM';
      const descVal = document.getElementById('donate-desc').value.trim() || 'Freshly prepared food packed in hygienic food-grade containers ready for collection.';
      const vegVal = document.getElementById('donate-veg-type') ? document.getElementById('donate-veg-type').value : 'Pure Veg';

      if (prevTitle) prevTitle.textContent = foodVal;
      if (prevRest) prevRest.innerHTML = `<i class="fa-solid fa-store"></i> ${restVal}`;
      if (prevCat) prevCat.textContent = catVal;
      if (prevQty) prevQty.textContent = qtyVal;
      if (prevLoc) prevLoc.textContent = locVal;
      if (prevDead) prevDead.textContent = deadVal;
      if (prevDesc) prevDesc.textContent = descVal;
      if (prevImg) prevImg.src = selectedImageUrl;
      if (prevTag) prevTag.innerHTML = `<i class="fa-solid fa-leaf"></i> ${vegVal}`;
    }

    // Attach real-time input listeners for live preview card
    [
      'donate-restaurant-name',
      'donate-food-name',
      'donate-category',
      'donate-quantity',
      'donate-address',
      'donate-deadline',
      'donate-desc',
      'donate-veg-type'
    ].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateLivePreview);
        el.addEventListener('change', updateLivePreview);
      }
    });

    presetOptions.forEach(opt => {
      opt.addEventListener('click', function () {
        presetOptions.forEach(o => o.classList.remove('selected'));
        this.classList.add('selected');
        selectedImageUrl = this.getAttribute('data-url');
        if (customImgInput) customImgInput.value = '';
        updateLivePreview();
      });
    });

    if (customImgInput) {
      customImgInput.addEventListener('input', function () {
        if (this.value.trim()) {
          presetOptions.forEach(o => o.classList.remove('selected'));
          selectedImageUrl = this.value.trim();
          updateLivePreview();
        }
      });
    }

    // Quick Fill Demo Donation Button
    const quickFillBtn = document.getElementById('btn-quick-fill-donation');
    if (quickFillBtn) {
      quickFillBtn.addEventListener('click', function () {
        const setVal = (id, val) => {
          const el = document.getElementById(id);
          if (el) el.value = val;
        };

        setVal('donate-restaurant-name', 'Handi Heritage Fine Dining');
        setVal('donate-contact-person', 'Chef Vikram Rathore');
        setVal('donate-phone', '+91 98290 77889');
        setVal('donate-address', 'MI Road, Panch Batti, Jaipur');
        setVal('donate-food-name', 'Handi Dum Pulao & Paneer Lababdar Boxes');
        setVal('donate-category', 'Indian Meals');
        setVal('donate-quantity', '35 Packed Meals (Serves 35-40)');
        setVal('donate-veg-type', 'Pure Veg');
        setVal('donate-preptime', 'Today, 6:30 PM (Freshly Prepared)');
        setVal('donate-deadline', 'Today by 10:45 PM');
        setVal('donate-desc', 'Surplus banquet dinner items packed in leakproof aluminum containers with disposable spoons. Kept hot in insulated warmers.');

        presetOptions.forEach((o, i) => {
          if (i === 0) o.classList.add('selected');
          else o.classList.remove('selected');
        });
        selectedImageUrl = presetOptions[0].getAttribute('data-url');

        updateLivePreview();
        showToast('Sample banquet donation loaded! Click "Publish Donation" to test.', 'info');
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const restaurantName = document.getElementById('donate-restaurant-name').value.trim();
      const contactPerson = document.getElementById('donate-contact-person').value.trim();
      const phone = document.getElementById('donate-phone').value.trim();
      const foodName = document.getElementById('donate-food-name').value.trim();
      const category = document.getElementById('donate-category').value;
      const quantity = document.getElementById('donate-quantity').value.trim();
      const address = document.getElementById('donate-address').value.trim();
      const prepTime = document.getElementById('donate-preptime').value.trim();
      const deadline = document.getElementById('donate-deadline').value.trim();
      const description = document.getElementById('donate-desc').value.trim();
      const vegType = document.getElementById('donate-veg-type') ? document.getElementById('donate-veg-type').value : 'Pure Veg';

      if (!restaurantName || !contactPerson || !phone || !foodName || !category || !quantity || !address || !deadline) {
        showToast('Please complete all required fields indicated with an asterisk (*).', 'error');
        return;
      }

      const newListing = {
        id: 'fb-' + Date.now().toString().slice(-4),
        title: foodName,
        restaurant: restaurantName,
        category: category,
        quantity: quantity,
        location: address,
        prepTime: prepTime || 'Today, Fresh',
        deadline: deadline,
        status: 'Available',
        description: description || 'Freshly prepared surplus donation in safe containers.',
        image: selectedImageUrl,
        tags: [vegType, 'Verified Kitchen', 'Fresh Surplus'],
        contactPhone: phone,
        listedAt: new Date().toISOString()
      };

      const listings = getListings();
      listings.unshift(newListing);
      saveListings(listings);

      const successModal = document.getElementById('donation-success-modal');
      if (successModal) {
        const sName = document.getElementById('success-listing-name');
        const sQty = document.getElementById('success-listing-qty');
        const sDead = document.getElementById('success-listing-deadline');
        if (sName) sName.textContent = newListing.title;
        if (sQty) sQty.textContent = newListing.quantity;
        if (sDead) sDead.textContent = newListing.deadline;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      } else {
        showToast(`Congratulations! "${newListing.title}" is now published on the Food Marketplace!`, 'success', 5000);
      }

      form.reset();
      updateLivePreview();
    });

    const resetBtn = document.getElementById('btn-reset-donation');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        presetOptions.forEach((o, i) => {
          if (i === 0) o.classList.add('selected');
          else o.classList.remove('selected');
        });
        selectedImageUrl = presetOptions[0].getAttribute('data-url');
        updateLivePreview();
        showToast('Donation form reset.', 'info');
      });
    }

    // Initial preview setup
    updateLivePreview();
  }

  // =========================================================================
  // 9. NGO PORTAL & REGISTRATION (NGO-REGISTER.HTML & JOIN-AS-NGO.HTML)
  // =========================================================================
  function initNgoRegisterPage() {
    setupNgoTabs();
    setupNgoQuickFill();
    renderNgoDirectory();
    renderNgoFoodHub();
    renderNgoRequestsLog();

    const form = document.getElementById('ngo-registration-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const ngoName = document.getElementById('ngo-name').value.trim();
      const regNo = document.getElementById('ngo-reg-no').value.trim();
      const person = document.getElementById('ngo-contact-person').value.trim();
      const email = document.getElementById('ngo-email').value.trim();
      const phone = document.getElementById('ngo-phone').value.trim();
      const city = document.getElementById('ngo-city').value.trim();
      const address = document.getElementById('ngo-address').value.trim();
      const desc = document.getElementById('ngo-desc').value.trim();
      const cause = document.getElementById('ngo-cause') ? document.getElementById('ngo-cause').value : 'Hunger Relief';
      const vehicle = document.getElementById('ngo-vehicle') ? document.getElementById('ngo-vehicle').value : 'Insulated Van';

      if (!ngoName || !regNo || !person || !email || !phone || !address) {
        showToast('Please fill out all mandatory NGO verification details.', 'error');
        return;
      }

      const newNGO = {
        id: 'ngo-' + Date.now().toString().slice(-4),
        name: ngoName,
        regNo: regNo,
        person: person,
        email: email,
        phone: phone,
        city: city || 'Jaipur',
        address: address,
        desc: desc || 'Dedicated humanitarian partner providing safe community nourishment.',
        cause: cause,
        vehicle: vehicle,
        registeredAt: new Date().toLocaleDateString('en-IN')
      };

      const ngos = getNGOs();
      ngos.unshift(newNGO);
      saveNGOs(ngos);

      // Re-render directory
      renderNgoDirectory();

      const successModal = document.getElementById('ngo-success-modal');
      if (successModal) {
        const sName = document.getElementById('success-ngo-name');
        const sReg = document.getElementById('success-ngo-reg');
        if (sName) sName.textContent = newNGO.name;
        if (sReg) sReg.textContent = newNGO.regNo;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      } else {
        showToast(`Welcome! ${newNGO.name} has been successfully registered on Food Bridge.`, 'success', 5000);
      }

      form.reset();
    });
  }

  // NGO Tabs Controller
  function setupNgoTabs() {
    const tabBtns = document.querySelectorAll('.ngo-tab-btn');
    const tabPanes = document.querySelectorAll('.ngo-tab-pane');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        const targetId = this.getAttribute('data-tab');

        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        this.classList.add('active');
        const targetPane = document.getElementById(targetId);
        if (targetPane) {
          targetPane.classList.add('active');
          initScrollReveal();
        }
      });
    });
  }

  // Quick Demo Auto-Fill for NGO Registration
  function setupNgoQuickFill() {
    const fillBtn = document.getElementById('btn-quick-fill-ngo');
    if (!fillBtn) return;

    fillBtn.addEventListener('click', function () {
      const nameInput = document.getElementById('ngo-name');
      const regInput = document.getElementById('ngo-reg-no');
      const personInput = document.getElementById('ngo-contact-person');
      const emailInput = document.getElementById('ngo-email');
      const phoneInput = document.getElementById('ngo-phone');
      const cityInput = document.getElementById('ngo-city');
      const addressInput = document.getElementById('ngo-address');
      const descInput = document.getElementById('ngo-desc');

      if (nameInput) nameInput.value = 'Smile Uplift Community Kitchen';
      if (regInput) regInput.value = 'RJ/2023/048192';
      if (personInput) personInput.value = 'Kavita Singhal';
      if (emailInput) emailInput.value = 'kavita.singhal@smileuplift.org';
      if (phoneInput) phoneInput.value = '+91 98294 55667';
      if (cityInput) cityInput.value = 'Jaipur (Vaishali Nagar & Ajmer Road)';
      if (addressInput) addressInput.value = 'Plot 88, Queens Road, Vaishali Nagar, Jaipur';
      if (descInput) descInput.value = 'Volunteer-led community kitchen distributing 150+ wholesome meals daily to night shelters and clinics.';

      showToast('Sample NGO credentials loaded! Click "Register Organization" to test.', 'info');
    });
  }

  // Render NGO Roster / Directory
  function renderNgoDirectory() {
    const rosterGrid = document.getElementById('ngo-roster-grid');
    const countBadge = document.getElementById('ngo-count-badge');
    if (!rosterGrid) return;

    const ngos = getNGOs();
    if (countBadge) countBadge.textContent = ngos.length + ' Registered NGOs';

    rosterGrid.innerHTML = ngos.map(ngo => `
      <div class="ngo-roster-card reveal-on-scroll">
        <div class="ngo-roster-header">
          <div class="ngo-roster-icon">
            <i class="fa-solid fa-hand-holding-heart"></i>
          </div>
          <span class="badge badge-green"><i class="fa-solid fa-circle-check"></i> Verified Partner</span>
        </div>
        <h3>${ngo.name}</h3>
        <span style="font-size: 0.8rem; font-weight: 700; color: var(--color-orange);">Reg No: ${ngo.regNo}</span>
        <div class="ngo-roster-meta">
          <div><i class="fa-solid fa-user-tie"></i> <strong>Contact:</strong> ${ngo.person}</div>
          <div><i class="fa-solid fa-phone"></i> <strong>Phone:</strong> ${ngo.phone}</div>
          <div><i class="fa-solid fa-location-dot"></i> <strong>Zone:</strong> ${ngo.city || 'Jaipur'}</div>
          <div><i class="fa-solid fa-bullseye"></i> <strong>Cause:</strong> ${ngo.cause || 'Community Relief'}</div>
        </div>
        <p style="font-size: 0.84rem; color: var(--color-charcoal-muted); margin-bottom: 1rem; flex-grow: 1;">
          ${ngo.desc || 'Active humanitarian partner distributing warm meals.'}
        </p>
        <div style="padding-top: 0.75rem; border-top: 1px solid var(--color-cream-border); display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 0.75rem; color: var(--color-charcoal-muted);">Status: Active Dispatch</span>
          <button type="button" class="btn btn-outline-green btn-sm" onclick="window.FoodBridge.switchNgoTab('ngo-tab-request')">
            <i class="fa-solid fa-utensils"></i> Request Food
          </button>
        </div>
      </div>
    `).join('');

    initScrollReveal();
  }

  // Render Live Food Request Hub on NGO Page
  function renderNgoFoodHub() {
    const grid = document.getElementById('ngo-food-hub-grid');
    if (!grid) return;

    const listings = getListings();
    grid.innerHTML = listings.map(createFoodCardHTML).join('');
    initScrollReveal();
  }

  // Render Requests Log
  function renderNgoRequestsLog() {
    const tbody = document.getElementById('ngo-requests-tbody');
    if (!tbody) return;

    const reqs = getRequests();
    if (reqs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 2.5rem; color: var(--color-charcoal-muted);">No requests recorded yet. Select an available meal from the Request Food tab.</td></tr>`;
      return;
    }

    tbody.innerHTML = reqs.map(r => `
      <tr>
        <td><strong>${r.foodTitle}</strong></td>
        <td><i class="fa-solid fa-store text-green"></i> ${r.restaurant}</td>
        <td>${r.ngoName}</td>
        <td>${r.contactPerson} (${r.phone})</td>
        <td><span class="badge badge-orange">${r.pickupEta}</span></td>
        <td><span class="badge badge-green"><i class="fa-solid fa-truck"></i> ${r.status || 'Dispatched (Demo)'}</span></td>
      </tr>
    `).join('');
  }

  // =========================================================================
  // 10. IMPACT DASHBOARD & CALCULATOR (IMPACT.HTML)
  // =========================================================================
  function initImpactPage() {
    initAnimatedCounters();
    initImpactCalculator();
  }

  function initAnimatedCounters() {
    const statElements = document.querySelectorAll('.counter-val');
    if (statElements.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1800;
          const stepTime = 25;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              el.textContent = target.toLocaleString('en-IN') + suffix;
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(current).toLocaleString('en-IN') + suffix;
            }
          }, stepTime);

          obs.unobserve(el);
        }
      });
    }, { threshold: 0.15 });

    statElements.forEach(el => observer.observe(el));
  }

  function initImpactCalculator() {
    const slider = document.getElementById('impact-slider');
    const input = document.getElementById('impact-input');
    const resMeals = document.getElementById('calc-res-meals');
    const resKg = document.getElementById('calc-res-kg');
    const resCo2 = document.getElementById('calc-res-co2');
    const resWater = document.getElementById('calc-res-water');

    if (!slider || !input) return;

    function updateCalculations(meals) {
      meals = parseInt(meals, 10) || 0;
      if (meals < 1) meals = 1;
      if (meals > 5000) meals = 5000;

      slider.value = meals;
      input.value = meals;

      const kgSaved = Math.round(meals * 0.42);
      const co2Saved = Math.round(kgSaved * 2.5);
      const waterSaved = Math.round(meals * 150);

      if (resMeals) resMeals.textContent = meals.toLocaleString('en-IN');
      if (resKg) resKg.textContent = kgSaved.toLocaleString('en-IN') + ' kg';
      if (resCo2) resCo2.textContent = co2Saved.toLocaleString('en-IN') + ' kg';
      if (resWater) resWater.textContent = waterSaved.toLocaleString('en-IN') + ' L';
    }

    slider.addEventListener('input', function (e) {
      updateCalculations(e.target.value);
    });

    input.addEventListener('change', function (e) {
      updateCalculations(e.target.value);
    });
  }

  // =========================================================================
  // 11. CONTACT PAGE (CONTACT.HTML)
  // =========================================================================
  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const phone = document.getElementById('contact-phone') ? document.getElementById('contact-phone').value.trim() : '';
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required contact fields.', 'error');
        return;
      }

      showToast(`Thank you, ${name}! Your inquiry has been dispatched to Jaipur Operations. We'll be in touch shortly.`, 'success', 5000);
      form.reset();
    });
  }

  // =========================================================================
  // 12. FAQ ACCORDION ENGINE
  // =========================================================================
  function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
      btn.addEventListener('click', function () {
        const item = this.parentElement;
        const isActive = item.classList.contains('active');

        const siblingItems = item.parentElement.querySelectorAll('.faq-item');
        siblingItems.forEach(sib => sib.classList.remove('active'));

        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  }

  // =========================================================================
  // 13. SCROLL REVEAL ENGINE
  // =========================================================================
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (!revealElements.length) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

      revealElements.forEach(el => observer.observe(el));
    } else {
      revealElements.forEach(el => el.classList.add('is-revealed'));
    }
  }

  // =========================================================================
  // 14. MASTER PAGE ROUTER & DOM READY
  // =========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    initGlobalNav();
    setupModalListeners();

    const pageId = document.body.getAttribute('data-page');

    if (pageId === 'home') {
      initHomePage();
    } else if (pageId === 'explore') {
      initExploreFoodPage();
    } else if (pageId === 'donate') {
      initDonatePage();
    } else if (pageId === 'ngo' || document.getElementById('ngo-registration-form')) {
      initNgoRegisterPage();
    } else if (pageId === 'impact') {
      initImpactPage();
    } else if (pageId === 'contact') {
      initContactPage();
    }

    initScrollReveal();
  });

  // Global helper object for inline HTML handlers
  window.FoodBridge = {
    openDetails: openFoodDetailsModal,
    openRequest: openFoodRequestModal,
    closeModal: closeModal,
    showToast: showToast,
    switchNgoTab: function (tabId) {
      const btn = document.querySelector(`.ngo-tab-btn[data-tab="${tabId}"]`);
      if (btn) btn.click();
    },
    resetToDemoData: function () {
      localStorage.setItem('foodbridge_listings', JSON.stringify(INITIAL_FOOD_LISTINGS));
      localStorage.setItem('foodbridge_ngos', JSON.stringify(INITIAL_NGOS));
      localStorage.setItem('foodbridge_requests', JSON.stringify(INITIAL_REQUESTS));
      showToast('Food Bridge demonstration dataset reset successfully.', 'info');
      setTimeout(() => window.location.reload(), 900);
    }
  };

})();
