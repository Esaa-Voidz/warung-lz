let allProductsData = [];
let cart = [];
let isLoggedIn = false;
let currentUser = "";
let selectedProductForQty = null;

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    checkLoginStatus();
});

// --- SISTEM TOAST NOTIFIKASI (Tanpa Klik OK) ---
function showToast(message) {
    const container = document.getElementById('toastContainer');
    if(!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = message;
    
    container.appendChild(toast);

    // Animasi Muncul
    setTimeout(() => toast.classList.add('show'), 10);

    // Otomatis Hilang setelah 2.5 Detik
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// --- SISTEM PRODUK ---
async function fetchProducts() {
    try {
        const response = await fetch('data.php');
        allProductsData = await response.json();
        setupDropdown();
    } catch (e) { 
        console.error("Gagal mengambil data produk:", e); 
    }
}

function setupDropdown() {
    const menu = document.getElementById('categoryDropdown');
    if(!menu) return;
    const categories = ['Semua', ...new Set(allProductsData.map(item => item.kat))];
    menu.innerHTML = categories.map(cat => `<div class="dropdown-item" onclick="filterByCategory('${cat}')">${cat}</div>`).join('');
}

function filterByCategory(name) {
    const section = document.getElementById('produk');
    const line = document.getElementById('garis-pembatas');
    section.style.display = 'block';
    if(line) line.style.display = 'block';
    setTimeout(() => section.classList.add('show-content'), 10);
    const data = name === 'Semua' ? allProductsData : allProductsData.filter(p => p.kat === name);
    renderProducts(data);
    section.scrollIntoView({ behavior: 'smooth' });
}

function renderProducts(data) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = data.map(item => `
        <div class="card">
            <img src="${item.img}" onerror="this.src='https://via.placeholder.com/200'">
            <h4>${item.nama}</h4>
            <p class="price">Rp ${Number(item.harga).toLocaleString('id-ID')}</p>
            <button class="btn-buy" onclick="handleBuyClick('${item.nama}', ${item.harga})">Beli Sekarang</button>
        </div>
    `).join('');
}

// --- SISTEM LOGIN ---
function checkLoginStatus() {
    const savedUser = localStorage.getItem('warungLZ_user'); 
    if(savedUser) {
        isLoggedIn = true;
        currentUser = savedUser;
        document.getElementById('userDisplay').innerText = "👤 " + currentUser;
    }
}

function handleBuyClick(nama, harga) {
    if (!isLoggedIn) {
        document.getElementById('loginModal').style.display = 'block';
        return;
    }
    // Buka Popup Pilih Kuantitas dulu
    openQtyModal(nama, harga);
}

document.getElementById('loginForm').onsubmit = async function(e) {
    e.preventDefault();
    const fd = new FormData();
    fd.append('username', document.getElementById('loginUser').value);
    fd.append('password', document.getElementById('loginPass').value);

    try {
        const res = await fetch('login_proses.php', { method: 'POST', body: fd });
        const txt = await res.text();

        if(txt.trim() === 'success') {
            isLoggedIn = true;
            currentUser = document.getElementById('loginUser').value;
            localStorage.setItem('warungLZ_user', currentUser);
            showToast("✅ Login Berhasil!");
            setTimeout(() => location.reload(), 1000);
        } else {
            showToast("❌ Login Gagal: " + txt);
        }
    } catch (err) { 
        showToast("⚠️ Error menghubungi server."); 
    }
};

// --- MODAL KUANTITAS (PILIH JUMLAH) ---
function openQtyModal(nama, harga) {
    selectedProductForQty = { nama, harga };
    document.getElementById('qtyModalTitle').innerText = nama;
    document.getElementById('qtyModalPrice').innerText = 'Rp ' + Number(harga).toLocaleString('id-ID');
    document.getElementById('selectedQty').value = 1;
    document.getElementById('qtyModal').style.display = 'block';
}

function closeQtyModal() {
    document.getElementById('qtyModal').style.display = 'none';
    selectedProductForQty = null;
}

function changeQtyInput(amount) {
    const input = document.getElementById('selectedQty');
    let val = parseInt(input.value) || 1;
    val += amount;
    if (val < 1) val = 1;
    input.value = val;
}

function confirmAddToCart() {
    const qty = parseInt(document.getElementById('selectedQty').value) || 1;
    if (selectedProductForQty) {
        addToCart(selectedProductForQty.nama, selectedProductForQty.harga, qty);
        closeQtyModal();
    }
}

// --- SISTEM KERANJANG ---
function addToCart(nama, harga, qty = 1) {
    const existing = cart.find(item => item.nama === nama);
    if(existing) {
        existing.qty += qty;
    } else {
        cart.push({ nama, harga, qty });
    }
    updateCartCount();
    
    // Panggil Toast bawaan yang halus & otomatis
    showToast(`🛒 <b>${nama}</b> (${qty}x) berhasil ditambah!`);
}

function updateCartCount() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').innerText = totalQty;
}

function showCart() {
    if(cart.length === 0) {
        showToast("🛒 Keranjang Anda masih kosong.");
        return;
    }
    const cartList = document.getElementById('cartItems');
    let total = 0;
    
    cartList.innerHTML = cart.map((item, index) => {
        const subtotal = item.harga * item.qty;
        total += subtotal;
        return `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding: 10px; background:#f9f9f9; border-radius:8px;">
                <div style="text-align:left">
                    <strong style="color: var(--dark-brown);">${item.nama}</strong><br>
                    <small style="color: #666;">${item.qty} x Rp ${Number(item.harga).toLocaleString('id-ID')}</small>
                </div>
                <div style="text-align:right">
                    <span style="font-weight: bold; color: var(--primary);">Rp ${Number(subtotal).toLocaleString('id-ID')}</span><br>
                    <button onclick="removeFromCart(${index})" style="color:#e74c3c; border:none; background:none; cursor:pointer; font-size:12px; font-weight:bold; margin-top:3px;">Hapus</button>
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('cartTotal').innerText = "Rp " + Number(total).toLocaleString('id-ID');
    document.getElementById('cartModal').style.display = 'block';
}

function removeFromCart(index) {
    const removedItem = cart[index];
    cart.splice(index, 1);
    updateCartCount();
    showToast(`🗑️ ${removedItem.nama} dihapus dari keranjang.`);
    if(cart.length === 0) closeCart(); else showCart();
}

// --- SISTEM CHECKOUT ---
function openCheckoutForm() {
    document.getElementById('cartModal').style.display = 'none';
    document.getElementById('orderModal').style.display = 'block';
}

document.getElementById('orderForm').onsubmit = function(e) {
    e.preventDefault();
    const nama = document.getElementById('custNama').value;
    const pengiriman = document.getElementById('custPengiriman').value;
    const pembayaran = document.getElementById('custPembayaran').value;
    const alamat = document.getElementById('custAlamat').value;
    const catatan = document.getElementById('custCatatan').value || '-';
    
    let detailPesan = cart.map(i => `- ${i.nama} (${i.qty}x)`).join('%0A');
    let totalHarga = cart.reduce((sum, i) => sum + (i.harga * i.qty), 0);

    // Simpan ke database via PHP
    cart.forEach(item => {
        const fd = new FormData();
        fd.append('nama', nama); 
        fd.append('pengiriman', pengiriman);
        fd.append('pembayaran', pembayaran);
        fd.append('alamat', alamat); 
        fd.append('catatan', catatan);
        fd.append('produk', item.nama); 
        fd.append('jumlah', item.qty);
        fd.append('harga', item.harga);
        fetch('simpan_pesanan.php', { method: 'POST', body: fd });
    });

    // Format pesan WhatsApp
    const msg = `Halo Warung LZ, saya *${nama}* ingin pesan:%0A${detailPesan}%0A%0A*Total: Rp ${Number(totalHarga).toLocaleString('id-ID')}*%0A *Pengiriman:* ${pengiriman}%0A *Pembayaran:* ${pembayaran}%0A *Alamat:* ${alamat}%0A *Catatan:* ${catatan}`;
    
    window.open(`https://wa.me/6285862735932?text=${msg}`, '_blank');
    
    cart = [];
    updateCartCount();
    closeModal();
    showToast("🚀 Pesanan berhasil dikirim ke WhatsApp!");
};

// --- UTILITY MODALS ---
function toggleDropdown(e) {
    e.stopPropagation();
    document.getElementById('categoryDropdown').classList.toggle('show');
}

window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        const dropdowns = document.getElementsByClassName("dropdown-menu");
        for (let i = 0; i < dropdowns.length; i++) {
            let openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

function closeLogin() { document.getElementById('loginModal').style.display = 'none'; }
function closeCart() { document.getElementById('cartModal').style.display = 'none'; }
function closeModal() { document.getElementById('orderModal').style.display = 'none'; }

function toggleDashboard() {
    if (!isLoggedIn) {
        document.getElementById('loginModal').style.display = 'block';
    } else {
        document.getElementById('dashUsername').innerText = currentUser;
        document.getElementById('dashCartCount').innerText = cart.reduce((sum, item) => sum + item.qty, 0);
        document.getElementById('dashboardModal').style.display = 'block';
    }
}

function closeDashboard() {
    document.getElementById('dashboardModal').style.display = 'none';
}

function logout() {
    localStorage.removeItem('warungLZ_user');
    showToast("👋 Anda telah logout.");
    setTimeout(() => location.reload(), 1000);
}

// --- GOOGLE MAPS ---
function initMap() {
    const warungLZLocation = { lat: -6.585269882404153, lng: 108.50522292611873 }; 
    
    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 15,
        center: warungLZLocation
    });

    new google.maps.Marker({
        position: warungLZLocation,
        map: map,
        title: "Warung Sembako LZ"
    });
}

// Switch Tampilan antara Modal Login & Register
function switchForm(type) {
    if (type === 'register') {
        document.getElementById('loginFormContainer').style.display = 'none';
        document.getElementById('registerFormContainer').style.display = 'block';
    } else {
        document.getElementById('registerFormContainer').style.display = 'none';
        document.getElementById('loginFormContainer').style.display = 'block';
    }
}

// Handler Submit Form Register
document.getElementById('registerForm').onsubmit = async function(e) {
    e.preventDefault();
    const fd = new FormData();
    fd.append('username', document.getElementById('regUser').value);
    fd.append('password', document.getElementById('regPass').value);

    try {
        const res = await fetch('register_proses.php', { method: 'POST', body: fd });
        const txt = await res.text();

        if (txt.trim() === 'success') {
            showToast("🎉 Registrasi berhasil! Silakan Login.");
            // Reset form & alihkan tampilan ke Form Login
            document.getElementById('registerForm').reset();
            switchForm('login');
        } else {
            showToast("⚠️ " + txt);
        }
    } catch (err) {
        showToast("⚠️ Error menghubungi server.");
    }
};