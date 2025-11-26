// مفتاح التخزين المحلي (فريد لهذا الموقع لتجنب التداخل)
const STORAGE_KEY = 'future_corp_data_v1';

// --- بيانات افتراضية (تعمل كنموذج عند تشغيل الموقع لأول مرة) ---
const defaultServices = [
    {
        title: "دراسات الجدوى",
        desc: "إعداد دراسات جدوى اقتصادية وفنية متكاملة للمشاريع الناشئة والكبيرة.",
        price: "حسب المشروع",
        image: "https://placehold.co/600x400/021824/6fb8ff?text=Feasibility"
    },
    {
        title: "الاستشارات الهندسية",
        desc: "تقديم استشارات هندسية ومعمارية، وإشراف ميداني على التنفيذ.",
        price: "5000+",
        image: "https://placehold.co/600x400/021824/6fb8ff?text=Engineering"
    },
    {
        title: "إدارة المشاريع",
        desc: "إدارة احترافية للمشاريع تضمن التسليم في الوقت المحدد وضمن الميزانية.",
        price: "متغير",
        image: "https://placehold.co/600x400/021824/6fb8ff?text=Management"
    }
];

// --- دوال إدارة البيانات (CRUD) ---

// جلب البيانات
function getServices() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultServices;
}

// حفظ البيانات
function saveServices(services) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
}

// --- دوال الواجهة الأمامية (Frontend) ---

function renderServices() {
    const container = document.getElementById('services-container');
    if (!container) return; // نحن لسنا في الصفحة الرئيسية أو القسم غير موجود

    const services = getServices();
    container.innerHTML = services.map(service => `
        <div class="card">
            <div class="card-img-wrapper">
                <img src="${service.image}" alt="${service.title}" class="card-img" onerror="this.src='https://placehold.co/600x400?text=No+Image'">
            </div>
            <div class="card-content">
                <h3>${service.title}</h3>
                <p>${service.desc}</p>
                <div class="card-meta">
                    <span class="price-tag">${service.price}</span>
                    <a href="#contact" class="btn btn-sm btn-outline">طلب الخدمة</a>
                </div>
            </div>
        </div>
    `).join('');
}

// --- دوال لوحة التحكم (Dashboard) ---

function renderAdminTable() {
    const tbody = document.getElementById('admin-items-list');
    if (!tbody) return;

    const services = getServices();
    tbody.innerHTML = services.map((service, index) => `
        <tr>
            <td><img src="${service.image}" alt="img" onerror="this.src='https://placehold.co/50'"></td>
            <td>${service.title}</td>
            <td>${service.price}</td>
            <td>${service.desc.substring(0, 50)}...</td>
            <td>
                <div class="action-btns">
                    <button class="btn-sm btn-edit" onclick="openModal(${index})">تعديل</button>
                    <button class="btn-sm btn-delete" onclick="deleteService(${index})">حذف</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// فتح النافذة المنبثقة (Modal)
function openModal(index = -1) {
    const modal = document.getElementById('item-modal');
    const titleInput = document.getElementById('item-title');
    const priceInput = document.getElementById('item-price');
    const descInput = document.getElementById('item-desc');
    const imageInput = document.getElementById('item-image');
    const indexInput = document.getElementById('item-index');
    const modalTitle = document.getElementById('modal-title');

    if (!modal) return;

    if (index === -1) {
        // وضع الإضافة
        modalTitle.textContent = "إضافة خدمة جديدة";
        indexInput.value = -1;
        titleInput.value = "";
        priceInput.value = "";
        descInput.value = "";
        imageInput.value = "https://placehold.co/600x400";
    } else {
        // وضع التعديل
        const services = getServices();
        const service = services[index];
        modalTitle.textContent = "تعديل الخدمة";
        indexInput.value = index;
        titleInput.value = service.title;
        priceInput.value = service.price;
        descInput.value = service.desc;
        imageInput.value = service.image;
    }

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('item-modal');
    if (modal) modal.classList.remove('active');
}

// حذف خدمة
function deleteService(index) {
    if (confirm('هل أنت متأكد من حذف هذه الخدمة؟')) {
        const services = getServices();
        services.splice(index, 1);
        saveServices(services);
        renderAdminTable();
    }
}

// تسجيل الدخول (محاكاة بسيطة)
function login(e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === 'admin' && pass === 'admin123') {
        localStorage.setItem('isLoggedIn', 'true');
        checkAuth();
    } else {
        alert('بيانات الدخول غير صحيحة (جرب: admin / admin123)');
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    checkAuth();
}

function checkAuth() {
    const loginSection = document.getElementById('login-section');
    const dashboardSection = document.getElementById('dashboard-section');
    
    if (!loginSection || !dashboardSection) return;

    if (localStorage.getItem('isLoggedIn') === 'true') {
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        renderAdminTable();
    } else {
        loginSection.style.display = 'flex';
        dashboardSection.style.display = 'none';
    }
}

// --- التهيئة عند تحميل الصفحة (Initialization) ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. تفعيل القائمة (Navbar)
    const menuBtn = document.getElementById('menu-btn');
    const navbar = document.querySelector('.navbar');
    if (menuBtn && navbar) {
        menuBtn.addEventListener('click', () => navbar.classList.toggle('active'));
    }

    // 2. تحديد الصفحة الحالية وتشغيل الدوال المناسبة
    if (document.getElementById('services-container')) {
        // نحن في الصفحة الرئيسية
        renderServices();
    }

    if (document.getElementById('admin-items-list')) {
        // نحن في لوحة التحكم
        checkAuth();
        
        // ربط نموذج الدخول
        const loginForm = document.getElementById('admin-login-form');
        if (loginForm) loginForm.addEventListener('submit', login);

        // ربط نموذج الإضافة/التعديل
        const itemForm = document.getElementById('item-form');
        if (itemForm) {
            itemForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const index = parseInt(document.getElementById('item-index').value);
                const newService = {
                    title: document.getElementById('item-title').value,
                    price: document.getElementById('item-price').value,
                    desc: document.getElementById('item-desc').value,
                    image: document.getElementById('item-image').value
                };

                const services = getServices();
                if (index === -1) services.push(newService);
                else services[index] = newService;

                saveServices(services);
                renderAdminTable();
                closeModal();
            });
        }
    }
});