document.addEventListener('DOMContentLoaded', () => {
    let cart = [];

    const cartIcon = document.getElementById('cartIcon');
    const cartBadge = document.getElementById('cartBadge');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeDrawer = document.getElementById('closeDrawer');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalAmount = document.getElementById('cartTotalAmount');
    const toast = document.getElementById('toast');
    const checkoutBtn = document.getElementById('checkoutBtn');

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    function toggleCartDrawer(open) {
        if (open) {
            cartDrawer.classList.add('open');
            cartOverlay.classList.add('open');
        } else {
            cartDrawer.classList.remove('open');
            cartOverlay.classList.remove('open');
        }
    }

    cartIcon.addEventListener('click', () => toggleCartDrawer(true));
    closeDrawer.addEventListener('click', () => toggleCartDrawer(false));
    cartOverlay.addEventListener('click', () => toggleCartDrawer(false));

    function updateCartUI() {
        const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalCount;

        cartBadge.classList.add('bump');
        setTimeout(() => cartBadge.classList.remove('bump'), 200);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">購物車目前是空的，快去選購吧 🐱</p>';
            cartTotalAmount.textContent = 'NT$ 0';
            return;
        }

        let totalAmount = 0;
        cartItemsContainer.innerHTML = '';

        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            totalAmount += itemTotal;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <div class="item-price">NT$ ${item.price}</div>
                </div>
                <div class="item-controls">
                    <button class="qty-btn btn-minus" data-id="${item.id}">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn btn-plus" data-id="${item.id}">+</button>
                    <span class="remove-btn" data-id="${item.id}">🗑️</span>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotalAmount.textContent = `NT$ ${totalAmount}`;
    }

    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const name = e.target.getAttribute('data-name');
            const price = parseInt(e.target.getAttribute('data-price'));

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ id, name, price, qty: 1 });
            }

            updateCartUI();
            showToast(`🐱 已成功將「${name}」加入購物車！`);
        });
    });

    cartItemsContainer.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        if (!id) return;

        const item = cart.find(i => i.id === id);
        if (!item) return;

        if (e.target.classList.contains('btn-plus')) {
            item.qty += 1;
        } else if (e.target.classList.contains('btn-minus')) {
            if (item.qty > 1) {
                item.qty -= 1;
            } else {
                cart = cart.filter(i => i.id !== id);
            }
        } else if (e.target.classList.contains('remove-btn')) {
            cart = cart.filter(i => i.id !== id);
        }

        updateCartUI();
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('您的購物車是空的喔！');
        } else {
            alert('感謝您的訂購！系統已模擬進入結帳流程。');
            cart = [];
            updateCartUI();
            toggleCartDrawer(false);
        }
    });

    const tabBtns = document.querySelectorAll('.tab-btn');
    const productCards = document.querySelectorAll('.product-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            productCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    document.querySelectorAll('.color-selector').forEach(selector => {
        selector.addEventListener('click', (e) => {
            if (e.target.classList.contains('color-dot')) {
                const dots = selector.querySelectorAll('.color-dot');
                dots.forEach(d => d.classList.remove('active'));
                e.target.classList.add('active');
            }
        });
    });

    const discountModal = document.getElementById('discountModal');
    const openDiscountBtn = document.getElementById('openDiscountBtn');
    const bannerDiscountBtn = document.getElementById('bannerDiscountBtn');
    const closeModal = document.getElementById('closeModal');
    const verifyBtn = document.getElementById('verifyBtn');
    const studentEmail = document.getElementById('studentEmail');

    function openModal() {
        discountModal.classList.add('active');
    }

    function hideModal() {
        discountModal.classList.remove('active');
        studentEmail.value = '';
    }

    openDiscountBtn.addEventListener('click', openModal);
    bannerDiscountBtn.addEventListener('click', openModal);
    closeModal.addEventListener('click', hideModal);

    window.addEventListener('click', (e) => {
        if (e.target === discountModal) hideModal();
    });

    verifyBtn.addEventListener('click', () => {
        const emailValue = studentEmail.value.trim();
        if (emailValue) {
            hideModal();
            showToast('🎉 學生身份驗證成功！已為您套用專屬 9 折優惠。');
        } else {
            alert('請輸入有效的學校 Email 信箱！');
        }
    });

    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');

    hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(anchor => {
        anchor.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});
