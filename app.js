/**
 * AuraVoyages - Core Frontend Controller & Interactive Engine
 */

// Global State
const state = {
  currency: 'USD',
  currencyRates: {
    USD: { symbol: '$', rate: 1 },
    EUR: { symbol: '€', rate: 0.92 },
    GBP: { symbol: '£', rate: 0.79 },
    AUD: { symbol: 'A$', rate: 1.52 }
  },
  wishlist: JSON.parse(localStorage.getItem('auravoyages_wishlist') || '[]'),
  destinations: [
    {
      id: 'dest-amalfi',
      name: 'Amalfi Coast & Capri Private Yachting',
      region: 'europe',
      location: 'Italy, Europe',
      priceUSD: 4400,
      duration: '8 Days / 7 Nights',
      rating: 4.98,
      reviewsCount: 164,
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      tag: 'Bestseller',
      style: 'Private Yacht & Villa',
      description: 'Sail between Positano, Ravello and Capri aboard a 65ft private yacht with dedicated skipper and cliffside Michelin dining.'
    },
    {
      id: 'dest-kyoto',
      name: 'Kyoto Imperial Heritage & Mount Fuji',
      region: 'asia',
      location: 'Japan, Asia',
      priceUSD: 4950,
      duration: '10 Days / 9 Nights',
      rating: 5.0,
      reviewsCount: 198,
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      tag: 'Cultural Masterpiece',
      style: 'Historic Luxury Ryokan',
      description: 'Private tea ceremonies in ancient Gion, bullet train green-car passes, hot-spring onsens, and after-hours temple visits.'
    },
    {
      id: 'dest-serengeti',
      name: 'Serengeti Migration & Ngorongoro Crater',
      region: 'africa',
      location: 'Tanzania, Africa',
      priceUSD: 6800,
      duration: '9 Days / 8 Nights',
      rating: 4.99,
      reviewsCount: 235,
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
      tag: 'Big Five Exclusive',
      style: 'Ultra-Luxe Tented Camp',
      description: 'Helicopter game flights over the Mara River, bush breakfasts, Singita canvas lodges, and private wildlife trackers.'
    },
    {
      id: 'dest-borabora',
      name: 'Bora Bora Overwater Sanctuary',
      region: 'oceania',
      location: 'French Polynesia',
      priceUSD: 7500,
      duration: '7 Days / 6 Nights',
      rating: 4.97,
      reviewsCount: 142,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      tag: 'Romantic Escape',
      style: 'Overwater Lagoon Villa',
      description: 'Direct lagoon access from glass-floor villas, outrigger canoe champagne breakfasts, and manta ray snorkeling.'
    },
    {
      id: 'dest-swissalps',
      name: 'St. Moritz & Zermatt Glacier Express',
      region: 'europe',
      location: 'Switzerland, Alps',
      priceUSD: 5200,
      duration: '7 Days / 6 Nights',
      rating: 4.95,
      reviewsCount: 118,
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
      tag: 'Alpine Grandeur',
      style: 'Palace Hotel & Ski VIP',
      description: 'First-class Glacier Express panoramic excellence class, heli-skiing in Zermatt, and world-class thermal wellness.'
    },
    {
      id: 'dest-patagonia',
      name: 'Patagonia & Tierra Del Fuego Fjords',
      region: 'americas',
      location: 'Chile & Argentina',
      priceUSD: 6100,
      duration: '11 Days / 10 Nights',
      rating: 4.96,
      reviewsCount: 92,
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
      tag: 'Wilderness Epic',
      style: 'Luxury Eco-Dome Lodge',
      description: 'Guided glacier treks across Grey Glacier, guanaco tracking, Magellanic penguin colonies, and private asado feasts.'
    },
    {
      id: 'dest-antarctica',
      name: 'Antarctica Superyacht & Polar Ice',
      region: 'polar',
      location: 'Antarctic Peninsula',
      priceUSD: 11500,
      duration: '12 Days / 11 Nights',
      rating: 5.0,
      reviewsCount: 76,
      image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80',
      tag: 'Once-in-a-Lifetime',
      style: 'PC6 Luxury Icebreaker',
      description: 'Zodiac cruising among giant tabular icebergs, kayaking with humpback whales, and luxury heated balcony staterooms.'
    },
    {
      id: 'dest-santorini',
      name: 'Santorini & Mykonos Private Catamaran',
      region: 'europe',
      location: 'Greece, Cyclades',
      priceUSD: 3900,
      duration: '8 Days / 7 Nights',
      rating: 4.94,
      reviewsCount: 180,
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
      tag: 'Aegean Sunset',
      style: 'Cliffside Infinity Pool',
      description: 'Private infinity pool suites overlooking the caldera, private wine estate visits, and sunset catamaran cruises.'
    },
    {
      id: 'dest-maldives',
      name: 'Maldives Private Atoll Buyout',
      region: 'asia',
      location: 'Maldives, Indian Ocean',
      priceUSD: 8200,
      duration: '7 Days / 6 Nights',
      rating: 4.99,
      reviewsCount: 165,
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
      tag: 'Ultra-Luxury',
      style: 'Private Island Retreat',
      description: 'Seaplane transfers, private underwater restaurant dining, personal butler 24/7, and bioluminescent night diving.'
    }
  ],
  packages: [
    {
      id: 'pkg-med-grand',
      title: 'Grand Mediterranean Yacht & Riviera Explorer',
      days: '10 Days / 9 Nights',
      location: 'Monaco, Amalfi Coast & French Riviera',
      priceUSD: 5800,
      rating: 4.99,
      badge: 'Signature Expedition',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Private 72ft motor yacht cruising between Saint-Tropez & Capri',
        'VIP access to Monaco Yacht Club & Michelin-star wine cellar tastings',
        '5-Star Belmond & Aman luxury suites with private cliffside balconies',
        'Dedicated 24/7 concierge and chauffeured Mercedes S-Class'
      ]
    },
    {
      id: 'pkg-safari-sky',
      title: 'Serengeti Sky Safari & Zanzibar Atoll Retreat',
      days: '12 Days / 11 Nights',
      location: 'Tanzania & Zanzibar, East Africa',
      priceUSD: 8900,
      rating: 5.0,
      badge: 'Unrivaled Wildlife',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Private chartered Cessna flights directly between luxury safari camps',
        'Hot-air balloon sunrise champagne safaris over the Great Migration',
        'Singita luxury canvas suites with plunge pools and personal butlers',
        '4 nights in an exclusive Zanzibar private island beachfront villa'
      ]
    },
    {
      id: 'pkg-japan-zen',
      title: 'Imperial Japan: Shinkansen & Ryokan Sanctuaries',
      days: '11 Days / 10 Nights',
      location: 'Tokyo, Kyoto, Hakone & Mount Fuji',
      priceUSD: 6400,
      rating: 4.98,
      badge: 'Cultural Immersion',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Traditional luxury Onsen Ryokan stays with private open-air baths',
        'Private evening dining in Kyoto with certified Master Geiko',
        'Bullet Train Gran Class passes and private chauffeured transfers',
        'Behind-the-scenes master sword craftsman and ceramic workshops'
      ]
    }
  ],
  planner: {
    dest: 'Mediterranean Coast',
    basePrice: 4200,
    duration: 7,
    guests: 2,
    tierMultiplier: 1.0,
    addons: 0
  }
};

// Initialization on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  renderDestinations('all');
  renderPackages();
  updateWishlistUI();
  updatePlannerCalculations();
  initLucide();
  setupEventListeners();
});

function initLucide() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Event Listeners setup
function setupEventListeners() {
  // Currency Selector
  const currencySelector = document.getElementById('currencySelector');
  if (currencySelector) {
    currencySelector.addEventListener('change', (e) => {
      state.currency = e.target.value;
      renderDestinations();
      renderPackages();
      updatePlannerCalculations();
      updateWishlistUI();
      showToast(`Currency updated to ${state.currency}`, 'info');
    });
  }

  // Wishlist Header Button
  const wishlistBtn = document.getElementById('wishlistHeaderBtn');
  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', toggleWishlistDrawer);
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }

  // Search Engine Category Tabs
  document.querySelectorAll('.search-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.search-tab-btn').forEach(b => {
        b.classList.remove('active', 'bg-brand-600', 'text-white');
        b.classList.add('text-slate-600');
      });
      btn.classList.add('active', 'bg-brand-600', 'text-white');
      btn.classList.remove('text-slate-600');
      
      const tab = btn.dataset.tab;
      handleSearchTabFilter(tab);
    });
  });
}

// Currency Conversion Formatter
function formatPrice(amountInUSD) {
  const currentRate = state.currencyRates[state.currency] || state.currencyRates.USD;
  const converted = Math.round(amountInUSD * currentRate.rate);
  return `${currentRate.symbol}${converted.toLocaleString()}`;
}

// Render Destinations Grid
function renderDestinations(filterRegion = 'all') {
  const container = document.getElementById('destinationsGrid');
  if (!container) return;

  const filtered = filterRegion === 'all' 
    ? state.destinations 
    : state.destinations.filter(d => d.region === filterRegion);

  container.innerHTML = filtered.map(dest => {
    const isWishlisted = state.wishlist.includes(dest.id);
    return `
      <div class="group bg-white rounded-3xl overflow-hidden shadow-luxury hover:shadow-card-hover border border-slate-200/80 transition-all duration-300 flex flex-col justify-between">
        <div class="relative h-64 overflow-hidden">
          <img src="${dest.image}" alt="${dest.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          
          <!-- Top Tag & Wishlist -->
          <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span class="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-brand-gold text-[10px] font-bold tracking-wider uppercase border border-white/20">
              ${dest.tag}
            </span>
            <button onclick="toggleWishlist('${dest.id}')" class="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-slate-700 hover:text-rose-500 flex items-center justify-center transition-all shadow-md">
              <i data-lucide="heart" class="w-4 h-4 ${isWishlisted ? 'text-rose-500 fill-rose-500' : ''}"></i>
            </button>
          </div>

          <!-- Location on image -->
          <div class="absolute bottom-3 left-4 text-white">
            <div class="flex items-center gap-1 text-xs text-brand-300 font-semibold">
              <i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${dest.location}
            </div>
          </div>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs mb-2">
              <span class="text-slate-500 font-semibold flex items-center gap-1">
                <i data-lucide="calendar" class="w-3.5 h-3.5 text-brand-600"></i> ${dest.duration}
              </span>
              <span class="flex items-center gap-1 font-bold text-amber-500">
                <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-500"></i> ${dest.rating} (${dest.reviewsCount})
              </span>
            </div>

            <h3 class="font-serif text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
              ${dest.name}
            </h3>

            <p class="text-slate-600 text-xs mt-2 leading-relaxed line-clamp-2">
              ${dest.description}
            </p>
          </div>

          <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 uppercase font-semibold block">From</span>
              <span class="text-base font-extrabold text-slate-900">${formatPrice(dest.priceUSD)}</span>
              <span class="text-[10px] text-slate-500 font-normal">/ guest</span>
            </div>

            <button onclick="openBookingModal('${dest.name}', ${dest.priceUSD}, '${dest.image}')" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-brand-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm">
              <span>View & Book</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  initLucide();
}

// Render Packages Grid
function renderPackages() {
  const container = document.getElementById('packagesGrid');
  if (!container) return;

  container.innerHTML = state.packages.map(pkg => `
    <div class="group bg-white rounded-3xl overflow-hidden shadow-luxury hover:shadow-card-hover border border-slate-200/80 transition-all duration-300 flex flex-col justify-between">
      <div class="relative h-64 overflow-hidden">
        <img src="${pkg.image}" alt="${pkg.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
        
        <span class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-brand-gold text-slate-950 text-[10px] font-extrabold uppercase tracking-wider shadow-md">
          ${pkg.badge}
        </span>
        
        <div class="absolute bottom-4 left-4 right-4 text-white">
          <div class="text-xs text-brand-300 font-semibold mb-1 flex items-center gap-1">
            <i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${pkg.location}
          </div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-slate-200">${pkg.days}</span>
            <span class="flex items-center gap-1 text-xs font-bold text-brand-gold">
              <i data-lucide="star" class="w-3.5 h-3.5 fill-brand-gold"></i> ${pkg.rating}
            </span>
          </div>
        </div>
      </div>

      <div class="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 class="font-serif text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
            ${pkg.title}
          </h3>

          <div class="mt-4 space-y-2">
            ${pkg.highlights.map(h => `
              <div class="flex items-start gap-2 text-xs text-slate-600">
                <i data-lucide="check" class="w-4 h-4 text-brand-600 shrink-0 mt-0.5"></i>
                <span>${h}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-[10px] text-slate-400 uppercase font-semibold block">All-Inclusive Package</span>
            <span class="text-lg font-black text-brand-700">${formatPrice(pkg.priceUSD)}</span>
            <span class="text-[10px] text-slate-500 font-normal">/ traveler</span>
          </div>

          <button onclick="openBookingModal('${pkg.title}', ${pkg.priceUSD}, '${pkg.image}')" class="px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition-all shadow-md shadow-brand-700/20 flex items-center gap-2">
            <i data-lucide="calendar" class="w-3.5 h-3.5 text-brand-gold"></i>
            <span>Reserve Itinerary</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  initLucide();
}

// Filter Destinations
function filterDestinations(region) {
  document.querySelectorAll('.dest-filter-btn').forEach(btn => {
    btn.classList.remove('active', 'bg-brand-600', 'text-white');
    btn.classList.add('text-slate-600', 'bg-white');
  });

  const activeBtn = event ? event.currentTarget : null;
  if (activeBtn) {
    activeBtn.classList.add('active', 'bg-brand-600', 'text-white');
    activeBtn.classList.remove('text-slate-600', 'bg-white');
  }

  renderDestinations(region);
}

// Search Filter Handlers
function filterByTag(tagName) {
  const matching = state.destinations.filter(d => 
    d.name.toLowerCase().includes(tagName.toLowerCase()) || 
    d.location.toLowerCase().includes(tagName.toLowerCase())
  );
  
  const container = document.getElementById('destinationsGrid');
  if (container && matching.length > 0) {
    const element = document.getElementById('destinations');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    showToast(`Showing voyages for "${tagName}"`, 'success');
  }
}

function triggerSearch() {
  const region = document.getElementById('searchRegion').value;
  const style = document.getElementById('searchStyle').value;
  const duration = document.getElementById('searchDuration').value;

  let results = state.destinations;
  if (region !== 'all') {
    results = results.filter(d => d.region === region);
  }

  const container = document.getElementById('destinationsGrid');
  if (container) {
    renderDestinations(region);
    const destSec = document.getElementById('destinations');
    if (destSec) destSec.scrollIntoView({ behavior: 'smooth' });
    showToast(`Found ${results.length} curated luxury expeditions matching your criteria!`, 'success');
  }
}

function handleSearchTabFilter(tab) {
  if (tab === 'all') {
    renderDestinations('all');
  } else if (tab === 'luxury') {
    renderDestinations('africa');
  } else if (tab === 'island') {
    renderDestinations('oceania');
  } else if (tab === 'alpine') {
    renderDestinations('polar');
  } else if (tab === 'cultural') {
    renderDestinations('asia');
  }
}

// Wishlist Functionality
function toggleWishlist(destId) {
  const index = state.wishlist.indexOf(destId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast('Removed from your saved wishlist', 'info');
  } else {
    state.wishlist.push(destId);
    showToast('Saved to your luxury travel wishlist! ✨', 'success');
  }
  localStorage.setItem('auravoyages_wishlist', JSON.stringify(state.wishlist));
  updateWishlistUI();
  renderDestinations();
}

function updateWishlistUI() {
  const badge = document.getElementById('wishlistCountBadge');
  if (badge) {
    badge.textContent = state.wishlist.length;
  }

  const container = document.getElementById('wishlistItemsContainer');
  if (!container) return;

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 text-slate-400 text-sm">
        <i data-lucide="compass" class="w-10 h-10 mx-auto mb-2 text-slate-300"></i>
        Your wishlist is empty. Tap the heart on any destination or package to save it here!
      </div>
    `;
    initLucide();
    return;
  }

  const items = state.destinations.filter(d => state.wishlist.includes(d.id));
  container.innerHTML = items.map(item => `
    <div class="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover">
      <div class="flex-1 min-w-0">
        <h4 class="font-serif font-bold text-xs text-slate-900 truncate">${item.name}</h4>
        <div class="text-[11px] text-slate-500">${item.location}</div>
        <div class="text-xs font-bold text-brand-700 mt-1">${formatPrice(item.priceUSD)} <span class="text-[10px] text-slate-400 font-normal">/ guest</span></div>
      </div>
      <button onclick="toggleWishlist('${item.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-500">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
    </div>
  `).join('');

  initLucide();
}

function toggleWishlistDrawer() {
  const drawer = document.getElementById('wishlistDrawer');
  if (drawer) {
    drawer.classList.toggle('hidden');
  }
}

// Interactive Trip Planner Engine
function setPlannerDest(key, baseCost, title) {
  document.querySelectorAll('.planner-option-btn').forEach(b => {
    b.classList.remove('active');
    b.classList.remove('border-brand-400', 'bg-white/10');
    b.classList.add('bg-white/5');
  });

  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active', 'border-brand-400', 'bg-white/10');
  }

  state.planner.dest = title;
  state.planner.basePrice = baseCost;
  updatePlannerCalculations();
}

function adjustPlannerGuests(delta) {
  const count = state.planner.guests + delta;
  if (count >= 1 && count <= 12) {
    state.planner.guests = count;
    document.getElementById('plannerGuestsCount').textContent = `${count} ${count === 1 ? 'Guest' : 'Guests'}`;
    document.getElementById('plannerGuestsLabel').textContent = `${count} ${count === 1 ? 'Guest' : 'Guests'}`;
    updatePlannerCalculations();
  }
}

function updatePlannerCalculations() {
  const durationInput = document.getElementById('plannerDurationInput');
  if (durationInput) {
    state.planner.duration = parseInt(durationInput.value);
    document.getElementById('plannerDurationLabel').textContent = `${state.planner.duration} Nights`;
  }

  // Accommodation Tier
  const tierChecked = document.querySelector('input[name="accTier"]:checked');
  if (tierChecked) {
    state.planner.tierMultiplier = parseFloat(tierChecked.value);
  }

  // Addons calculation
  let addonsSum = 0;
  if (document.getElementById('addonHeli')?.checked) addonsSum += 1800;
  if (document.getElementById('addonMichelin')?.checked) addonsSum += 950;
  if (document.getElementById('addonGuide')?.checked) addonsSum += 1200;
  if (document.getElementById('addonSpa')?.checked) addonsSum += 650;
  state.planner.addons = addonsSum;

  // Base math
  // Base cost scaled by duration (pro-rated over 7 nights baseline)
  const durationFactor = state.planner.duration / 7;
  const perPersonCost = Math.round((state.planner.basePrice * durationFactor * state.planner.tierMultiplier) + (state.planner.addons / state.planner.guests));
  const totalCost = perPersonCost * state.planner.guests;

  // Update DOM displays
  const summaryDest = document.getElementById('plannerSummaryDest');
  if (summaryDest) summaryDest.textContent = state.planner.dest;

  const summaryDuration = document.getElementById('plannerSummaryDuration');
  if (summaryDuration) summaryDuration.innerHTML = `<i data-lucide="clock" class="w-3.5 h-3.5 text-brand-gold"></i> ${state.planner.duration} Nights`;

  const summaryGuests = document.getElementById('plannerSummaryGuests');
  if (summaryGuests) summaryGuests.innerHTML = `<i data-lucide="users" class="w-3.5 h-3.5 text-brand-gold"></i> ${state.planner.guests} ${state.planner.guests === 1 ? 'Guest' : 'Guests'}`;

  const baseEl = document.getElementById('breakdownBase');
  if (baseEl) baseEl.textContent = formatPrice(state.planner.basePrice);

  const tierEl = document.getElementById('breakdownTier');
  if (tierEl) {
    let tierName = '5★ Suite';
    if (state.planner.tierMultiplier === 1.45) tierName = 'Private Villa';
    if (state.planner.tierMultiplier === 2.1) tierName = 'Superyacht';
    tierEl.textContent = `${state.planner.tierMultiplier}x (${tierName})`;
  }

  const addonsEl = document.getElementById('breakdownAddons');
  if (addonsEl) addonsEl.textContent = `+${formatPrice(state.planner.addons)}`;

  const totalEl = document.getElementById('plannerTotalPrice');
  if (totalEl) totalEl.textContent = formatPrice(totalCost);

  const perPersonEl = document.getElementById('plannerPerPersonPrice');
  if (perPersonEl) perPersonEl.textContent = `approx. ${formatPrice(perPersonCost)} / guest`;

  initLucide();
}

function submitCustomPlan() {
  openBookingModal(`Custom Expedition: ${state.planner.dest} (${state.planner.duration} Nights)`);
}

function downloadProposalDraft() {
  showToast('Generating official PDF Itinerary & Cost Summary...', 'info');
  setTimeout(() => {
    showToast('Your custom itinerary draft has been generated successfully! Check your inbox.', 'success');
  }, 1200);
}

// Modal & Booking Form
function openBookingModal(packageTitle = 'Custom Tailored Voyage', price = 4200, imgUrl = null) {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;

  document.getElementById('modalPackageTitle').textContent = packageTitle;
  document.getElementById('modalPackagePrice').textContent = formatPrice(price);
  
  if (imgUrl) {
    document.getElementById('modalPackageImg').src = imgUrl;
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  initLucide();
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

function handleBookingSubmit() {
  const name = document.getElementById('bookName').value;
  const email = document.getElementById('bookEmail').value;
  const date = document.getElementById('bookDate').value;

  closeBookingModal();
  showToast(`Thank you, ${name}! Your VIP concierge has reserved your dates for ${date}. We have dispatched your private confirmation to ${email}.`, 'success');
}

function handleNewsletterSubmit() {
  const email = document.getElementById('newsletterEmail').value;
  document.getElementById('newsletterEmail').value = '';
  showToast(`Welcome to AuraVoyages VIP Club! Your $250 voucher was sent to ${email}`, 'success');
}

// Mobile Menu
function toggleMobileMenu() {
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) {
    drawer.classList.toggle('hidden');
  }
}

// VoyageAI Live Concierge Assistant
function toggleAIChat() {
  const win = document.getElementById('aiChatWindow');
  if (win) {
    win.classList.toggle('hidden');
    win.classList.toggle('flex');
  }
}

function sendQuickPrompt(prompt) {
  document.getElementById('chatInput').value = prompt;
  handleUserChat();
}

function handleUserChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  const chatContainer = document.getElementById('chatMessages');
  
  // User bubble
  const userMsg = document.createElement('div');
  userMsg.className = 'flex justify-end';
  userMsg.innerHTML = `
    <div class="bg-brand-700 text-white p-3 rounded-2xl rounded-tr-none text-xs max-w-[85%] shadow-sm leading-relaxed">
      ${text}
    </div>
  `;
  chatContainer.appendChild(userMsg);
  input.value = '';
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // AI Typing / Response Simulation
  setTimeout(() => {
    let reply = "AuraVoyages specializes in bespoke luxury itineraries worldwide. Our team will tailor every detail including private aviation, villas, and privileged access.";
    const lower = text.toLowerCase();

    if (lower.includes('safari') || lower.includes('serengeti') || lower.includes('africa')) {
      reply = "Our Serengeti Sky Safari includes private chartered flights directly into luxury Singita camps, hot air ballooning at sunrise, and 1-on-1 wildlife trackers. Would you like me to open the reservation builder?";
    } else if (lower.includes('romantic') || lower.includes('honeymoon') || lower.includes('bora bora')) {
      reply = "For romantic escapes, we highly recommend our French Polynesia Overwater Sanctuary or Amalfi Coast private yacht voyages with private chef candlelit beach dinners.";
    } else if (lower.includes('booking') || lower.includes('process') || lower.includes('cost')) {
      reply = "Our booking process is seamless: 1. You configure or choose an itinerary. 2. A dedicated Travel Director contacts you within 2 hours. 3. 100% refundable deposits up to 30 days prior.";
    } else if (lower.includes('japan') || lower.includes('kyoto') || lower.includes('tokyo')) {
      reply = "Our Imperial Japan Journey features private access to ancient temples in Kyoto, Michelin 3-Star Kaiseki dining, and 5-Star Onsen Ryokan stays with Mount Fuji views.";
    }

    const aiMsg = document.createElement('div');
    aiMsg.className = 'flex gap-2';
    aiMsg.innerHTML = `
      <div class="w-6 h-6 rounded-full bg-brand-700 text-white flex items-center justify-center shrink-0 text-[10px] font-bold">AI</div>
      <div class="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 text-slate-700 shadow-sm leading-relaxed text-xs">
        ${reply}
      </div>
    `;
    chatContainer.appendChild(aiMsg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    initLucide();
  }, 600);
}

// Global Toast Notification Helper
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  const bgColor = type === 'success' ? 'bg-slate-900 border-teal-500' : 'bg-slate-900 border-brand-gold';
  const icon = type === 'success' ? 'check-circle' : 'info';
  const iconColor = type === 'success' ? 'text-teal-400' : 'text-brand-gold';

  toast.className = `toast-item pointer-events-auto flex items-center gap-3 p-4 rounded-2xl ${bgColor} text-white border shadow-2xl text-xs max-w-sm`;
  toast.innerHTML = `
    <i data-lucide="${icon}" class="w-5 h-5 ${iconColor} shrink-0"></i>
    <span class="leading-snug">${message}</span>
  `;

  container.appendChild(toast);
  initLucide();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
