(() => {
  const WHATSAPP_NUMBER = '919883379315';

  const productGrid = document.getElementById('product-grid');
  const collectionTitle = document.getElementById('collection-title');
  const collectionCount = document.getElementById('collection-count');
  const navLinks = document.querySelectorAll('.nav-link');
  const filterPills = document.querySelectorAll('.filter-pill');

  const bagDrawer = document.getElementById('bag-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const openBagBtn = document.getElementById('open-bag-btn');
  const closeBagBtn = document.getElementById('close-bag-btn');
  const bagItemsEl = document.getElementById('bag-items');
  const bagCountEl = document.getElementById('bag-count');
  const bagSubtotalEl = document.getElementById('bag-subtotal');
  const checkoutBtn = document.getElementById('checkout-btn');
  const toastEl = document.getElementById('toast');

  // Checkout Modal elements
  const checkoutBackdrop = document.getElementById('checkout-backdrop');
  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutCloseBtn = document.getElementById('checkout-close-btn');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutConfirmation = document.getElementById('checkout-confirmation');
  const checkoutDoneBtn = document.getElementById('checkout-done-btn');

  // Quick-View Modal elements
  const qvBackdrop = document.getElementById('qv-backdrop');
  const qvModal = document.getElementById('qv-modal');
  const qvCloseBtn = document.getElementById('qv-close-btn');
  const qvMainImg = document.getElementById('qv-main-img');
  const qvFallback = document.getElementById('qv-fallback');
  const qvFallbackLabel = document.getElementById('qv-fallback-label');
  const qvThumbs = document.getElementById('qv-thumbs');
  const qvEyebrow = document.getElementById('qv-eyebrow');
  const qvTitle = document.getElementById('qv-title');
  const qvPrice = document.getElementById('qv-price');
  const qvDesc = document.getElementById('qv-desc');
  const qvFabric = document.getElementById('qv-fabric');
  const qvSizes = document.getElementById('qv-sizes');
  const qvAddBtn = document.getElementById('qv-add-btn');
  const qvWhatsappBtn = document.getElementById('qv-whatsapp-btn');
  const qvCopyLinkBtn = document.getElementById('qv-copy-link');
  const qvCopyCaptionBtn = document.getElementById('qv-copy-caption');
  const qvDownloadPhotoBtn = document.getElementById('qv-download-photo');

  const bagBuyerTypeSelect = document.getElementById('bag-buyer-type');
  const checkoutBuyerTypeSelect = document.getElementById('checkout-buyer-type');

  let activeCategory = 'All';
  let liveProducts = [...PRODUCTS];
  let bag = JSON.parse(localStorage.getItem('maurya_bag') || '[]');
  const selectedSizes = {};
  let activeQvProduct = null;
  let toastTimer = null;

  function formatINR(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  function saveBag() {
    localStorage.setItem('maurya_bag', JSON.stringify(bag));
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function setCategory(category, shouldScroll = false) {
    activeCategory = category;

    navLinks.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });

    filterPills.forEach((pill) => {
      const isActive = pill.dataset.category === category;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });

    renderProducts();

    if (shouldScroll) {
      document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    }
  }

  function buildResellerCaption(product) {
    return [
      product.name,
      `Category: ${product.category}`,
      `Available Sizes: ${product.sizes.join(', ')}`,
      `Fabric & Details: ${product.description}`,
      `Price: ${formatINR(product.price)}`
    ].join('\n');
  }

  async function copyProductCaption(product) {
    const caption = buildResellerCaption(product);
    try {
      await navigator.clipboard.writeText(caption);
      showToast('Caption copied (ready for WhatsApp)');
    } catch {
      showToast('Unable to copy caption');
    }
  }

  async function copyProductLink(product) {
    const url = `${window.location.origin}${window.location.pathname}#${product.id}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Share link copied');
    } catch {
      showToast(`Share link: #${product.id}`);
    }
  }

  function downloadProductPhoto(product) {
    const imgSrc = product.images[0];
    const link = document.createElement('a');
    link.href = imgSrc;
    link.download = `${product.id}-${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading photo...');
  }

  function renderProducts() {
    const filtered =
      activeCategory === 'All'
        ? liveProducts
        : activeCategory === "Today's Drop"
          ? liveProducts.filter((item) => item.isTodaysDrop)
          : liveProducts.filter((item) => item.category === activeCategory);

    collectionTitle.textContent = activeCategory === 'All' ? 'All Pieces' : activeCategory;
    collectionCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'Piece' : 'Pieces'}`;

    productGrid.innerHTML = filtered
      .map((product) => {
        const currentSize = selectedSizes[product.id] || product.sizes[1] || product.sizes[0];
        const statusClass = product.status === 'Low Stock' ? 'low-stock' : '';

        return `
        <article class="product-card" data-id="${product.id}">
          <div class="product-media">
            <span class="product-status ${statusClass}">${product.status}</span>
            ${product.isTodaysDrop ? '<span class="todays-drop-badge">Today\'s Drop</span>' : ''}
            <img
              class="product-img img-front"
              src="${product.images[0]}"
              alt="${product.name} front view"
              loading="lazy"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='none'; this.parentElement.querySelector('.img-fallback').classList.add('visible');"
            />
            <img
              class="product-img img-back"
              src="${product.images[1] || product.images[0]}"
              alt="${product.name} back view"
              loading="lazy"
              onerror="this.style.display='none';"
            />
            <div class="img-fallback">
              <span class="fallback-monogram">MF</span>
              <span class="fallback-label">${product.category}</span>
            </div>
          </div>

          <div class="product-info">
            <div class="product-badges-mobile">
              <span class="product-status ${statusClass}">${product.status}</span>
              ${product.isTodaysDrop ? '<span class="todays-drop-badge">Today\'s Drop</span>' : ''}
            </div>
            <div class="product-row">
              <h3 class="product-name">${product.name}</h3>
              <span class="product-price">${formatINR(product.price)}</span>
            </div>
            <p class="product-desc">${product.description}</p>

            <div class="size-pills" role="group" aria-label="Select size for ${product.name}">
              ${product.sizes
                .map(
                  (size) => `
                  <button
                    type="button"
                    class="size-pill ${size === currentSize ? 'selected' : ''}"
                    data-id="${product.id}"
                    data-size="${size}"
                  >${size}</button>
                `
                )
                .join('')}
            </div>

            <button class="add-to-bag-btn" data-id="${product.id}">Add to Bag</button>

            <div class="card-utils">
              <button type="button" class="card-util-btn" data-util="caption" data-id="${product.id}" title="Copy Caption" aria-label="Copy Caption">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              </button>
              <button type="button" class="card-util-btn" data-util="download" data-id="${product.id}" title="Download Photo" aria-label="Download Photo">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              </button>
              <button type="button" class="card-util-btn" data-util="link" data-id="${product.id}" title="Copy Share Link" aria-label="Copy Share Link">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  }

  function renderBag() {
    const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    bagCountEl.textContent = totalQty;
    bagSubtotalEl.textContent = formatINR(subtotal);

    if (bag.length === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your shopping bag is currently empty.</p>';
      return;
    }

    bagItemsEl.innerHTML = bag
      .map(
        (item) => `
        <div class="bag-item">
          <div>
            <div class="bag-item-title">${item.name}</div>
            <div class="bag-item-meta">Size: ${item.size} &bull; ${formatINR(item.price)} &times; ${item.qty}</div>
            <div class="bag-item-controls">
              <button class="qty-btn" data-action="dec" data-key="${item.key}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-action="inc" data-key="${item.key}" aria-label="Increase quantity">+</button>
              <button class="remove-btn" data-action="remove" data-key="${item.key}">Remove</button>
            </div>
          </div>
          <div class="product-price">${formatINR(item.price * item.qty)}</div>
        </div>
      `
      )
      .join('');
  }

  function addToBag(productId) {
    const product = liveProducts.find((p) => String(p.id) === String(productId));
    if (!product) return;

    const size = selectedSizes[productId] || product.sizes[1] || product.sizes[0];
    const key = `${product.id}-${size}`;
    const existing = bag.find((item) => item.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({ key, id: product.id, name: product.name, size, price: product.price, qty: 1 });
    }

    saveBag();
    renderBag();
    showToast(`Added ${product.name} (${size}) to bag`);
  }

  function openDrawer() {
    bagDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    bagDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    bagDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    bagDrawer.setAttribute('aria-hidden', 'true');
  }

  navLinks.forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category, true));
  });

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => setCategory(pill.dataset.category, false));
  });

  productGrid.addEventListener('click', (e) => {
    const utilBtn = e.target.closest('.card-util-btn');
    if (utilBtn) {
      e.stopPropagation();
      const product = liveProducts.find((p) => String(p.id) === String(utilBtn.dataset.id));
      if (!product) return;
      if (utilBtn.dataset.util === 'caption') copyProductCaption(product);
      if (utilBtn.dataset.util === 'download') downloadProductPhoto(product);
      if (utilBtn.dataset.util === 'link') copyProductLink(product);
      return;
    }

    const sizeBtn = e.target.closest('.size-pill');
    if (sizeBtn) {
      const { id, size } = sizeBtn.dataset;
      selectedSizes[id] = size;
      const card = sizeBtn.closest('.product-card');
      card.querySelectorAll('.size-pill').forEach((p) => p.classList.remove('selected'));
      sizeBtn.classList.add('selected');
      return;
    }

    const addBtn = e.target.closest('.add-to-bag-btn');
    if (addBtn) {
      addToBag(addBtn.dataset.id);
      return;
    }

    const mediaOrTitle = e.target.closest('.product-media, .product-name');
    if (mediaOrTitle) {
      const card = mediaOrTitle.closest('.product-card');
      if (card) openQuickView(card.dataset.id);
    }
  });

  function setQvImage(src, alt) {
    qvFallback.classList.remove('visible');
    qvMainImg.style.display = 'block';
    qvMainImg.src = src;
    qvMainImg.alt = alt;
    qvMainImg.onerror = () => {
      qvMainImg.style.display = 'none';
      qvFallback.classList.add('visible');
    };
  }

  function updateWhatsappHref(product, size) {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${product.id}`;
    const text = encodeURIComponent(
      `Hi Maurya Fashion, I would like to order ${product.name} (Size: ${size}) — ${formatINR(product.price)}. ${shareUrl}`
    );
    qvWhatsappBtn.href = `https://wa.me/?text=${text}`;
  }

  function openQuickView(productId) {
    const product = liveProducts.find((p) => String(p.id) === String(productId));
    if (!product) return;

    activeQvProduct = product;
    const currentSize = selectedSizes[product.id] || product.sizes[1] || product.sizes[0];

    qvEyebrow.textContent = `${product.category} • ${product.status}`;
    qvTitle.textContent = product.name;
    qvPrice.textContent = formatINR(product.price);
    qvDesc.textContent = product.description;
    qvFabric.textContent = `${product.description} Pre-shrunk, small-batch numbered finish.`;
    qvFallbackLabel.textContent = product.category;

    setQvImage(product.images[0], `${product.name} front view`);

    const viewLabels = ['Front View', 'Back View'];
    qvThumbs.innerHTML = product.images
      .map(
        (img, idx) => `
        <button type="button" class="qv-thumb ${idx === 0 ? 'active' : ''}" data-src="${img}" data-label="${viewLabels[idx] || 'View'}">
          ${viewLabels[idx] || `View ${idx + 1}`}
        </button>
      `
      )
      .join('');

    qvSizes.innerHTML = product.sizes
      .map(
        (size) => `
        <button type="button" class="size-pill ${size === currentSize ? 'selected' : ''}" data-size="${size}">
          ${size}
        </button>
      `
      )
      .join('');

    updateWhatsappHref(product, currentSize);

    if (window.location.hash !== `#${product.id}`) {
      history.replaceState(null, '', `#${product.id}`);
    }

    qvBackdrop.classList.add('open');
    qvModal.classList.add('open');
    qvModal.setAttribute('aria-hidden', 'false');
  }

  function closeQuickView() {
    qvBackdrop.classList.remove('open');
    qvModal.classList.remove('open');
    qvModal.setAttribute('aria-hidden', 'true');
    activeQvProduct = null;
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  qvThumbs.addEventListener('click', (e) => {
    const thumb = e.target.closest('.qv-thumb');
    if (!thumb || !activeQvProduct) return;
    qvThumbs.querySelectorAll('.qv-thumb').forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');
    setQvImage(thumb.dataset.src, `${activeQvProduct.name} ${thumb.dataset.label}`);
  });

  qvSizes.addEventListener('click', (e) => {
    const pill = e.target.closest('.size-pill');
    if (!pill || !activeQvProduct) return;
    const size = pill.dataset.size;
    selectedSizes[activeQvProduct.id] = size;
    qvSizes.querySelectorAll('.size-pill').forEach((p) => p.classList.remove('selected'));
    pill.classList.add('selected');
    updateWhatsappHref(activeQvProduct, size);
    renderProducts();
  });

  qvAddBtn.addEventListener('click', () => {
    if (activeQvProduct) addToBag(activeQvProduct.id);
  });

  qvCopyLinkBtn.addEventListener('click', () => {
    if (activeQvProduct) copyProductLink(activeQvProduct);
  });

  qvCopyCaptionBtn.addEventListener('click', () => {
    if (activeQvProduct) copyProductCaption(activeQvProduct);
  });

  qvDownloadPhotoBtn.addEventListener('click', () => {
    if (activeQvProduct) downloadProductPhoto(activeQvProduct);
  });

  qvCloseBtn.addEventListener('click', closeQuickView);
  qvBackdrop.addEventListener('click', closeQuickView);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && qvModal.classList.contains('open')) closeQuickView();
  });

  function handleHashRoute() {
    const hashId = window.location.hash.replace('#', '').trim();
    if (hashId && liveProducts.some((p) => String(p.id) === hashId)) {
      openQuickView(hashId);
    }
  }

  async function fetchLiveProducts() {
    if (typeof supabaseClient === 'undefined') return;
    try {
      const { data, error } = await supabaseClient
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        const todayStr = new Date().toISOString().slice(0, 10);
        liveProducts = data.map((row) => ({
          id: String(row.id),
          name: row.name,
          category: row.category,
          price: Number(row.price),
          sizes: Array.isArray(row.sizes) && row.sizes.length ? row.sizes : ['Free Size'],
          status: row.status || 'In Stock',
          description: row.description || '',
          images: Array.isArray(row.images) && row.images.length ? row.images : [''],
          isTodaysDrop: row.created_at ? String(row.created_at).slice(0, 10) === todayStr : true
        }));
        renderProducts();
        handleHashRoute();
      }
    } catch (err) {
      console.warn('Supabase fetch fallback to local catalog:', err);
    }
  }

  window.addEventListener('hashchange', handleHashRoute);
  handleHashRoute();
  fetchLiveProducts();

  bagItemsEl.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;

    const { action, key } = actionBtn.dataset;
    const item = bag.find((i) => i.key === key);
    if (!item) return;

    if (action === 'inc') item.qty += 1;
    if (action === 'dec') item.qty -= 1;
    if (action === 'remove' || item.qty <= 0) {
      bag = bag.filter((i) => i.key !== key);
    }

    saveBag();
    renderBag();
  });

  openBagBtn.addEventListener('click', openDrawer);
  closeBagBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  bagBuyerTypeSelect.addEventListener('change', () => {
    checkoutBuyerTypeSelect.value = bagBuyerTypeSelect.value;
  });

  checkoutBuyerTypeSelect.addEventListener('change', () => {
    bagBuyerTypeSelect.value = checkoutBuyerTypeSelect.value;
  });

  function openCheckoutModal() {
    checkoutBuyerTypeSelect.value = bagBuyerTypeSelect.value;
    checkoutForm.hidden = false;
    checkoutConfirmation.hidden = true;
    checkoutBackdrop.classList.add('open');
    checkoutModal.classList.add('open');
    checkoutModal.setAttribute('aria-hidden', 'false');
  }

  function closeCheckoutModal() {
    checkoutBackdrop.classList.remove('open');
    checkoutModal.classList.remove('open');
    checkoutModal.setAttribute('aria-hidden', 'true');
  }

  checkoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (bag.length === 0) {
      showToast('Your bag is empty');
      return;
    }
    closeDrawer();
    openCheckoutModal();
  });

  checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  checkoutBackdrop.addEventListener('click', closeCheckoutModal);
  checkoutDoneBtn.addEventListener('click', closeCheckoutModal);

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (bag.length === 0) {
      showToast('Your bag is empty');
      return;
    }

    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const buyerType = checkoutBuyerTypeSelect.value;

    if (!name || !phone || !address) {
      showToast('Please fill in all delivery details');
      return;
    }

    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsText = bag
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (Size: ${item.size}) x${item.qty} — ${formatINR(item.price * item.qty)}\n   View Item: ${window.location.origin}/#${item.id}`
      )
      .join('\n');

    const message = [
      'Hello Maurya Fashion, I would like to place an order:',
      `Buying as: ${buyerType}`,
      '',
      itemsText,
      '',
      `Subtotal: ${formatINR(subtotal)}`,
      '',
      'Customer Details:',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Address: ${address}`
    ].join('\n');

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    bag = [];
    saveBag();
    renderBag();
    checkoutForm.reset();
    checkoutForm.hidden = true;
    checkoutConfirmation.hidden = false;
  });

  renderProducts();
  renderBag();
})();
