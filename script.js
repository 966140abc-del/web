document.addEventListener('DOMContentLoaded', () => {
    
    // ===== 1. 餐點數量試算與動態購物車 =====
    const cart = {};
    const cartBar = document.getElementById('cartBar');
    const cartCountEl = document.getElementById('cartCount');
    const cartTotalEl = document.getElementById('cartTotal');

    document.querySelectorAll('.menu-card').forEach(card => {
        const id = card.dataset.id;
        const name = card.dataset.name;
        const price = parseInt(card.dataset.price);
        const qtySpan = card.querySelector('.item-qty');

        card.querySelector('.plus').addEventListener('click', () => {
            cart[id] = cart[id] || { name, price, qty: 0 };
            cart[id].qty++;
            qtySpan.textContent = cart[id].qty;
            updateCartBar();
        });

        card.querySelector('.minus').addEventListener('click', () => {
            if (cart[id] && cart[id].qty > 0) {
                cart[id].qty--;
                qtySpan.textContent = cart[id].qty;
                if (cart[id].qty === 0) delete cart[id];
                updateCartBar();
            }
        });
    });

    function updateCartBar() {
        let totalCount = 0;
        let totalPrice = 0;

        Object.values(cart).forEach(item => {
            totalCount += item.qty;
            totalPrice += item.price * item.qty;
        });

        cartCountEl.textContent = totalCount;
        cartTotalEl.textContent = `$${totalPrice}`;

        if (totalCount > 0) {
            cartBar.classList.add('active');
        } else {
            cartBar.classList.remove('active');
        }
    }

    // ===== 2. 點餐明細 Modal 視窗控制 =====
    const orderModal = document.getElementById('orderModal');
    const btnCheckout = document.getElementById('btnCheckout');
    const modalClose = document.getElementById('modalClose');
    const modalOrderList = document.getElementById('modalOrderList');
    const modalTotal = document.getElementById('modalTotal');
    const btnCopyOrder = document.getElementById('btnCopyOrder');

    btnCheckout.addEventListener('click', () => {
        modalOrderList.innerHTML = '';
        let totalPrice = 0;

        Object.values(cart).forEach(item => {
            const itemTotal = item.price * item.qty;
            totalPrice += itemTotal;

            const row = document.createElement('div');
            row.className = 'modal-order-item';
            row.innerHTML = `
                <span>${item.name} x ${item.qty}</span>
                <span>$${itemTotal}</span>
            `;
            modalOrderList.appendChild(row);
        });

        modalTotal.textContent = `$${totalPrice}`;
        orderModal.classList.add('active');
    });

    modalClose.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    // 複製點餐內容至剪貼簿
    btnCopyOrder.addEventListener('click', () => {
        let text = "【三個雞排哥】預訂餐點明細：\n";
        let totalPrice = 0;
        Object.values(cart).forEach(item => {
            text += `- ${item.name} x ${item.qty} ($${item.price * item.qty})\n`;
            totalPrice += item.price * item.qty;
        });
        text += `總金額：$${totalPrice}\n預訂電話：04-0000-0000`;

        navigator.clipboard.writeText(text).then(() => {
            alert('已成功複製預訂明細！撥打電話時可方便比對點餐。');
        });
    });

    // ===== 3. 手機端漢堡選單 =====
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // ===== 4. FAQ 手風琴摺疊 =====
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            const isOpen = faqItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

            if (!isOpen) {
                faqItem.classList.add('active');
            }
        });
    });

    // ===== 5. 返回頁首按鈕 =====
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
