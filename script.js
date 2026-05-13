let articles = [
    { id: "1", title: "آخر رسالة قبل الرحيل", author: "سارة", content: "كتبتُ لك هذه الرسالة وأنا أعلم أنك لن تقرأها أبداً. قررت أن أرحل اليوم، لا لأني توقفت عن حبك، بل لأني تعبت من حبك وحدي.", image: "https://picsum.photos/id/104/400/250", category: "broken", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "2", title: "جدران باردة", author: "محمد", content: "في غرفة لا يزورها أحد، أتحدث مع الغبار. كل شيء هنا يموت بهدوء، حتى الذكريات تتجمد.", image: "https://picsum.photos/id/42/400/250", category: "sadstories", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "3", title: "ضوء آخر الليل", author: "ليلى", content: "أجلس على حافة النافذة، أتأكد أن القمر لا يزال يتابع انهياري.", image: "https://picsum.photos/id/106/400/250", category: "night", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "4", title: "شمعة تحترق", author: "أحمد", content: "مثل شمعة في نهاية ليل طويل، أحترق ببطء. لا أحد لاحظ أن لهبي يخفت.", image: "https://picsum.photos/id/132/400/250", category: "night", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "5", title: "وردة مذبوحة", author: "نور", content: "قطفت وردة حمراء من حديقة أحلامي. كانت جميلة، لكن أشواكها جرحت يدي.", image: "https://picsum.photos/id/170/400/250", category: "broken", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "6", title: "المقهى المهجور", author: "يوسف", content: "كنت أجلس في مقهى مهجور على زاوية الشارع. كل شيء يذكرني بك.", image: "https://picsum.photos/id/96/400/250", category: "sadstories", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "7", title: "خلف القناع", author: "لبنى", content: "أضحك مع الناس كي لا يرون جراحي. قناعي بدأ يثقل، أريد أن أخلعه.", image: "https://picsum.photos/id/64/400/250", category: "night", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "8", title: "دمية مهجورة", author: "ريم", content: "تركوني على الرف، أنتظر أن يأتي أحد ليمسح الغبار عني.", image: "https://picsum.photos/id/197/400/250", category: "sadstories", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "9", title: "محطة القطار", author: "سامي", content: "أقف على رصيف محطة القطار، أنتظر قطاراً لن يأتي أبداً.", image: "https://picsum.photos/id/172/400/250", category: "broken", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "10", title: "أمطار بدون وطن", author: "ناجي", content: "المطر يسقط في كل مكان، لكنه لا يروي عطشي للحنين.", image: "https://picsum.photos/id/250/400/250", category: "night", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "11", title: "صورة بالأبيض والأسود", author: "فاطمة", content: "نظرت إلى صورتنا القديمة. كنا نبتسم وقتها، كنا نظن أن السعادة ستستمر.", image: "https://picsum.photos/id/26/400/250", category: "sadstories", published: true, sympathy: 0, authorId: "1", comments: [] },
    { id: "12", title: "وداعاً أيها الأمل", author: "عمر", content: "اليوم أعلن الحداد على آخر أمل كان يعيش في قلبي.", image: "https://picsum.photos/id/155/400/250", category: "broken", published: true, sympathy: 0, authorId: "1", comments: [] }
];

let users = [
    { id: "1", username: "admin", password: "admin123", role: "chief", name: "Edward Elric", avatar: "👑", bio: "رئيس التحرير والمطور الأسطوري", email: "admin@sh3oor.com", createdAt: new Date().toISOString() }
];

let currentUser = null;
let totalSympathy = 0;

function updateStyle(variable, value) {
    document.documentElement.style.setProperty(variable, value);
    localStorage.setItem(`style_${variable}`, value);
    showToast(`🎨 تم تغيير ${variable}`);
}

function loadStyles() {
    let bg = localStorage.getItem('style_--bg-body');
    let text = localStorage.getItem('style_--text-color');
    let btn = localStorage.getItem('style_--btn-bg');
    if(bg) document.documentElement.style.setProperty('--bg-body', bg);
    if(text) document.documentElement.style.setProperty('--text-color', text);
    if(btn) document.documentElement.style.setProperty('--btn-bg', btn);
}

function saveData() {
    localStorage.setItem("magazine_users", JSON.stringify(users));
    localStorage.setItem("magazine_articles", JSON.stringify(articles));
    localStorage.setItem("magazine_sympathy", totalSympathy);
    if (currentUser) localStorage.setItem("magazine_currentUser", JSON.stringify(currentUser));
}

function loadData() {
    let stored = localStorage.getItem("magazine_users");
    if (stored) users = JSON.parse(stored);
    stored = localStorage.getItem("magazine_articles");
    if (stored) articles = JSON.parse(stored);
    stored = localStorage.getItem("magazine_sympathy");
    if (stored) totalSympathy = parseInt(stored);
    stored = localStorage.getItem("magazine_currentUser");
    if (stored) currentUser = JSON.parse(stored);
    updateStats();
}

function updateStats() {
    let published = articles.filter(a => a.published === true).length;
    document.getElementById('statArticles').innerText = published;
    document.getElementById('statUsers').innerText = users.length;
    document.getElementById('statSympathy').innerText = totalSympathy;
}

function loadPage(page) {
    let content = '';
    if (page === 'home') content = renderHomePage();
    else if (page === 'night') content = renderCategoryPage('night', '🌙 خواطر ليلية');
    else if (page === 'sadstories') content = renderCategoryPage('sadstories', '📖 قصص حزينة');
    else if (page === 'broken') content = renderCategoryPage('broken', '💔 رسائل مكسورة');
    else if (page === 'login') content = getLoginForm();
    else if (page === 'register') content = getRegisterForm();
    else if (page === 'dashboard') content = getDashboard();
    else if (page === 'settings') content = getSettingsForm();
    else if (page === 'styleSettings') content = getStyleSettings();
    else if (page === 'manageUsers' && currentUser?.role === 'chief') content = getManageUsersPage();
    else if (page === 'manageArticles' && currentUser?.role === 'chief') content = getManageArticlesPage();
    else if (page === 'siteStats' && currentUser?.role === 'chief') content = getSiteStatsPage();
    else if (page === 'myArticles' && currentUser) content = getMyArticlesPage();
    else if (page === 'writeArticle' && currentUser) content = getWriteArticleForm();
    else content = '<div class="auth-form"><h3>مرحباً بك في شعور مشوش</h3><button class="sad-btn" onclick="loadPage(\'login\')">دخول</button> <button class="sad-btn" onclick="loadPage(\'register\')">تسجيل</button></div>';
    
    document.getElementById('pageContent').innerHTML = content;
    updateNavbar();
    updateUserStatus();
}

function renderHomePage() {
    return `<div style="padding:0 1rem;">
        <div style="display:flex; justify-content:center; gap:0.5rem; margin:1rem;">
            <input type="text" id="searchInput" placeholder="🔍 بحث..." style="width:200px;">
            <button class="sad-btn" onclick="searchArticles()">بحث</button>
        </div>
        <div class="articles-grid">
            ${articles.filter(a => a.published).map(art => renderArticleCard(art)).join('')}
        </div>
    </div>`;
}

function renderCategoryPage(category, title) {
    let filtered = articles.filter(a => a.published && a.category === category);
    return `<div style="padding:0 1rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin:1rem;">
            <h2 style="color:#aa8c54;">${title}</h2>
            <button class="sad-btn" onclick="loadPage('home')">↺ رجوع</button>
        </div>
        <div class="articles-grid">
            ${filtered.map(art => renderArticleCard(art)).join('')}
        </div>
    </div>`;
}

function renderArticleCard(art) {
    let catName = art.category === 'night' ? 'خواطر ليلية' : art.category === 'sadstories' ? 'قصص حزينة' : 'رسائل مكسورة';
    return `<div class="article-card" onclick="openArticle('${art.id}')">
        <img class="card-img" src="${art.image}" onerror="this.src='https://picsum.photos/id/22/400/250'">
        <div class="card-body">
            <span style="font-size:0.7rem; background:#2a1e14; padding:2px 8px; border-radius:20px;">${catName}</span>
            <h3>📖 ${art.title}</h3>
            <p style="color:#aa8c54;">✍️ ${art.author}</p>
            <p>${art.content.substring(0, 80)}...</p>
            <div style="margin-top:8px;"><span style="background:#2a1e14; padding:2px 8px; border-radius:20px;">💔 ${art.sympathy || 0}</span></div>
        </div>
    </div>`;
}

function openArticle(articleId) {
    let art = articles.find(a => a.id === articleId);
    if (!art) return;
    
    let modal = document.createElement('div');
    modal.className = 'modal';
    let commentsHtml = `<div style="margin-top:1rem; border-top:1px solid #aaa; padding-top:1rem;"><h4>💬 تعليقات (${art.comments?.length || 0})</h4>`;
    if (art.comments) {
        art.comments.forEach(c => {
            commentsHtml += `<div class="comment"><strong>${c.user}</strong><br>${c.text}</div>`;
        });
    }
    commentsHtml += `<textarea id="commentText" rows="2" placeholder="اكتب تعليقاً..." style="margin-top:10px;"></textarea>
                    <button class="sad-btn" onclick="addComment('${art.id}')">💬 أضف تعليقاً</button></div>`;
    
    modal.innerHTML = `<div class="modal-content">
        <h2 style="color:#e8c89e;">${art.title}</h2>
        <p style="color:#aa8c54;">✍️ ${art.author}</p>
        <img src="${art.image}" style="width:100%; border-radius:15px; margin:10px 0;">
        <p>${art.content}</p>
        ${commentsHtml}
        <div style="display:flex; gap:10px; margin-top:15px;">
            <button class="sad-btn" onclick="addSympathy('${art.id}')">💔 تعاطف (${art.sympathy || 0})</button>
            <button class="sad-btn" onclick="this.parentElement.parentElement.parentElement.remove()">✖ إغلاق</button>
        </div>
    </div>`;
    document.body.appendChild(modal);
}

function addComment(articleId) {
    let commentText = document.getElementById('commentText')?.value;
    if (!commentText) { showToast("اكتب تعليقاً"); return; }
    if (!currentUser) { showToast("سجل دخول أولاً"); return; }
    let art = articles.find(a => a.id === articleId);
    if (art) {
        if (!art.comments) art.comments = [];
        art.comments.push({ user: currentUser.name, text: commentText });
        saveData();
        showToast("💬 تم إضافة تعليقك");
        document.querySelector('.modal')?.remove();
        openArticle(articleId);
    }
}

function addSympathy(articleId) {
    let art = articles.find(a => a.id === articleId);
    if (art) {
        art.sympathy = (art.sympathy || 0) + 1;
        totalSympathy++;
        saveData();
        updateStats();
        showToast('💔 شكراً لتعاطفك');
        document.querySelector('.modal')?.remove();
        openArticle(articleId);
    }
}

function searchArticles() {
    let term = document.getElementById('searchInput')?.value.toLowerCase();
    if (!term) return;
    let filtered = articles.filter(a => a.published && (a.title.toLowerCase().includes(term) || a.content.toLowerCase().includes(term)));
    document.getElementById('pageContent').innerHTML = `<div style="padding:0 1rem;">
        <div style="display:flex; justify-content:space-between; margin:1rem;">
            <h2>نتائج البحث عن: "${term}"</h2>
            <button class="sad-btn" onclick="loadPage('home')">↺ رجوع</button>
        </div>
        <div class="articles-grid">${filtered.map(art => renderArticleCard(art)).join('')}</div>
    </div>`;
}

function getLoginForm() {
    return `<div class="auth-form">
        <h3 style="text-align:center;">🔐 تسجيل الدخول</h3>
        <input type="text" id="loginUser" placeholder="اسم المستخدم">
        <input type="password" id="loginPass" placeholder="كلمة المرور">
        <button class="sad-btn" onclick="login()" style="width:100%;">دخول</button>
        <p style="text-align:center; margin-top:1rem;">ليس لديك حساب؟ <a onclick="loadPage('register')" style="color:#aa8c54; cursor:pointer;">إنشاء حساب</a></p>
    </div>`;
}

function getRegisterForm() {
    return `<div class="auth-form">
        <h3 style="text-align:center;">📝 إنشاء حساب</h3>
        <input type="text" id="regUser" placeholder="اسم المستخدم">
        <input type="password" id="regPass" placeholder="كلمة المرور">
        <input type="text" id="regName" placeholder="الاسم الظاهر">
        <button class="sad-btn" onclick="register()" style="width:100%;">تسجيل</button>
        <p style="text-align:center; margin-top:1rem;"><a onclick="loadPage('login')" style="color:#aa8c54; cursor:pointer;">لديك حساب؟ سجل دخول</a></p>
    </div>`;
}

function login() {
    let username = document.getElementById('loginUser')?.value;
    let password = document.getElementById('loginPass')?.value;
    let user = users.find(u => u.username === username && u.password === password);
    if (user) {
        currentUser = { ...user };
        saveData();
        showToast(`✨ مرحباً ${user.name}`);
        loadPage('home');
    } else {
        showToast('❌ اسم مستخدم أو كلمة مرور خاطئة');
    }
}

function register() {
    let username = document.getElementById('regUser')?.value;
    let password = document.getElementById('regPass')?.value;
    let name = document.getElementById('regName')?.value;
    if (!username || !password) { showToast("أكمل البيانات"); return; }
    if (users.find(u => u.username === username)) { showToast("اسم المستخدم موجود"); return; }
    let newUser = { id: Date.now().toString(), username, password, role: "writer", name: name || username, avatar: "✍️", bio: "", email: "", createdAt: new Date().toISOString() };
    users.push(newUser);
    currentUser = { ...newUser };
    saveData();
    showToast(`✅ مرحباً ${name || username}`);
    loadPage('home');
}

function logout() {
    currentUser = null;
    localStorage.removeItem("magazine_currentUser");
    showToast('👋 تم تسجيل الخروج');
    loadPage('home');
}

function getDashboard() {
    if (!currentUser) return getLoginForm();
    return `<div class="auth-form">
        <div style="text-align:center; font-size:2rem;">${currentUser.avatar || '👤'}</div>
        <h3 style="text-align:center;">${currentUser.name}</h3>
        <p style="text-align:center;">⭐ ${currentUser.role === 'chief' ? 'رئيس التحرير' : (currentUser.role === 'editor' ? 'محرر' : 'كاتب')}</p>
        <hr>
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
            <button class="sad-btn" onclick="loadPage('writeArticle')">✍️ كتابة مقال</button>
            <button class="sad-btn" onclick="loadPage('myArticles')">📋 مقالاتي</button>
            <button class="sad-btn" onclick="loadPage('settings')">⚙️ إعدادات الحساب</button>
            
            ${currentUser.role === 'chief' ? `
                <hr>
                <h4 style="text-align:center;">👑 لوحة رئيس التحرير</h4>
                <button class="sad-btn" onclick="loadPage('manageUsers')">👥 إدارة المستخدمين (ترقية/حذف)</button>
                <button class="sad-btn" onclick="loadPage('manageArticles')">📝 إدارة المقالات</button>
                <button class="sad-btn" onclick="loadPage('siteStats')">📊 إحصائيات المخطط البياني</button>
                <button class="sad-btn" onclick="loadPage('styleSettings')">🎨 تعديل ستايل الويب</button>
            ` : ''}
            <button class="sad-btn danger-btn" onclick="logout()">🚪 تسجيل خروج</button>
        </div>
    </div>`;
}

function getSettingsForm() {
    if (!currentUser) return getLoginForm();
    return `<div class="auth-form">
        <h3 style="text-align:center;">⚙️ إعدادات الحساب</h3>
        <p style="text-align:center; font-size:0.7rem; color:#aa8c54;">✏️ عدل بياناتك الشخصية من هنا</p>
        <hr>
        <div class="setting-group">
            <label>👤 الاسم الظاهر</label>
            <input type="text" id="setName" value="${escapeHtml(currentUser.name || '')}" placeholder="الاسم الذي يظهر للجميع">
        </div>
        <div class="setting-group">
            <label>📧 البريد الإلكتروني</label>
            <input type="email" id="setEmail" value="${escapeHtml(currentUser.email || '')}" placeholder="example@domain.com">
        </div>
        <div class="setting-group">
            <label>📝 نبذة عنك</label>
            <textarea id="setBio" rows="3" placeholder="اكتب سطرين عن نفسك...">${escapeHtml(currentUser.bio || '')}</textarea>
        </div>
        <div class="setting-group">
            <label>🔑 كلمة المرور الجديدة</label>
            <input type="password" id="setPass" placeholder="اتركه فارغاً إذا لا تريد التغيير">
        </div>
        <div class="setting-group">
            <label>✅ تأكيد كلمة المرور الجديدة</label>
            <input type="password" id="setConfirm" placeholder="أعد كتابة كلمة المرور">
        </div>
        <hr>
        <button class="sad-btn" onclick="saveSettings()" style="width:100%; margin-top:0.5rem;">💾 حفظ التغييرات</button>
        <button class="sad-btn" onclick="loadPage('dashboard')" style="width:100%; margin-top:0.5rem;">↺ رجوع</button>
    </div>`;
}

function escapeHtml(text) {
    if (!text) return '';
    return text.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function saveSettings() {
    let newName = document.getElementById('setName')?.value.trim();
    let newEmail = document.getElementById('setEmail')?.value.trim();
    let newBio = document.getElementById('setBio')?.value;
    let newPass = document.getElementById('setPass')?.value;
    let confirmPass = document.getElementById('setConfirm')?.value;
    
    if (newName) currentUser.name = newName;
    if (newEmail !== undefined) currentUser.email = newEmail;
    currentUser.bio = newBio || '';
    
    let userInList = users.find(u => u.id === currentUser.id);
    if (userInList) {
        if (newName) userInList.name = newName;
        userInList.email = currentUser.email;
        userInList.bio = currentUser.bio;
    }
    
    if (newPass) {
        if (newPass === confirmPass) {
            currentUser.password = newPass;
            if (userInList) userInList.password = newPass;
            showToast("✅ تم تغيير كلمة المرور بنجاح");
        } else {
            showToast("❌ كلمة المرور الجديدة غير متطابقة");
            return;
        }
    } else if (confirmPass) {
        showToast("❌ يرجى كتابة كلمة المرور الجديدة في الحقل المخصص");
        return;
    }
    
    saveData();
    showToast("✅ تم حفظ جميع التغييرات");
    loadPage('dashboard');
}

function getStyleSettings() {
    if (!currentUser || currentUser.role !== 'chief') return "<div class='auth-form'>غير مصرح لك</div>";
    return `<div class="admin-form">
        <h2 style="color:#e8c89e;">🎨 تعديل ستايل الويب</h2>
        <p style="font-size:0.7rem;">غير الألوان زي ما تحب (دي هتاثر على متصفحك بس)</p>
        <hr>
        <label>لون الخلفية</label>
        <input type="color" id="clrBg" value="#0a0a0f">
        <label>لون الخط الأساسي</label>
        <input type="color" id="clrText" value="#e0d4c0">
        <label>لون الزرار</label>
        <input type="color" id="clrBtn" value="#2a1e14">
        <button class="sad-btn" onclick="applyStyleChanges()" style="width:100%; margin-top:10px;">💾 حفظ التغييرات</button>
        <button class="sad-btn" onclick="resetStyle()" style="width:100%; margin-top:5px;">🔄 إعادة تعيين الستايل</button>
        <button class="sad-btn" onclick="loadPage('dashboard')" style="width:100%; margin-top:5px;">↺ رجوع</button>
    </div>`;
}

function applyStyleChanges() {
    let bg = document.getElementById('clrBg').value;
    let text = document.getElementById('clrText').value;
    let btn = document.getElementById('clrBtn').value;
    updateStyle('--bg-body', bg);
    updateStyle('--text-color', text);
    updateStyle('--btn-bg', btn);
    document.documentElement.style.setProperty('--card-bg', bg);
    document.documentElement.style.setProperty('--header-bg', bg);
    showToast("✅ تم تحديث شكل الويب");
}

function resetStyle() {
    localStorage.removeItem('style_--bg-body');
    localStorage.removeItem('style_--text-color');
    localStorage.removeItem('style_--btn-bg');
    location.reload();
}

function getManageUsersPage() {
    if (currentUser?.role !== 'chief') return "<div class='auth-form'>غير مصرح لك</div>";
    let html = `<div class="admin-form">
        <h2 style="color:#e8c89e;">👥 إدارة المستخدمين (ترقية/حذف)</h2>
        <button class="sad-btn" onclick="loadPage('dashboard')">↺ رجوع</button>
        <hr>
        <div style="max-height: 400px; overflow-y: auto;">`;
    users.forEach(user => {
        html += `<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #4a3a2a; padding:0.5rem;">
            <div>${user.avatar || '👤'} <strong>${escapeHtml(user.name)}</strong><br><small>@${escapeHtml(user.username)}</small></div>
            <div style="font-size:0.7rem;">${user.role === 'chief' ? '👑 رئيس' : (user.role === 'editor' ? '📝 محرر' : '✍️ كاتب')}</div>
            <div>
                ${user.id !== currentUser.id ? `
                    <button class="sad-btn" style="padding:3px 8px;" onclick="promoteUser('${user.id}')">⭐ ترقية</button>
                    <button class="sad-btn danger-btn" style="padding:3px 8px;" onclick="deleteUser('${user.id}')">🗑️ حذف</button>
                ` : '<span style="color:#aaa;">أنت</span>'}
            </div>
        </div>`;
    });
    html += `</div></div>`;
    return html;
}

function promoteUser(userId) {
    let user = users.find(u => u.id === userId);
    if (!user) return;
    if (user.role === 'writer') {
        user.role = 'editor';
        showToast(`✅ تم ترقية ${user.name} إلى محرر`);
    } else if (user.role === 'editor') {
        user.role = 'chief';
        showToast(`✅ تم ترقية ${user.name} إلى رئيس تحرير`);
    } else {
        showToast("لا يمكن ترقية رئيس التحرير");
        return;
    }
    saveData();
    loadPage('manageUsers');
}

function deleteUser(userId) {
    if (confirm("هل تريد حذف هذا المستخدم نهائياً؟")) {
        users = users.filter(u => u.id !== userId);
        articles = articles.filter(a => a.authorId !== userId);
        saveData();
        updateStats();
        showToast("✅ تم حذف المستخدم");
        loadPage('manageUsers');
    }
}

function getManageArticlesPage() {
    if (currentUser?.role !== 'chief') return "<div class='auth-form'>غير مصرح لك</div>";
    let html = `<div class="admin-form">
        <h2 style="color:#e8c89e;">📝 إدارة المقالات</h2>
        <button class="sad-btn" onclick="loadPage('dashboard')">↺ رجوع</button>
        <hr>`;
    articles.forEach(art => {
        html += `<div style="border-bottom:1px solid #4a3a2a; padding:0.5rem;">
            <div><strong>${escapeHtml(art.title)}</strong> - ${escapeHtml(art.author)}</div>
            <div style="font-size:0.7rem;">الحالة: ${art.published ? '✅ منشور' : '📝 مسودة'} | 💔 ${art.sympathy || 0}</div>
            <div style="margin-top:0.5rem;">
                <button class="sad-btn" style="padding:3px 10px;" onclick="togglePublish('${art.id}')">${art.published ? 'إلغاء النشر' : 'نشر'}</button>
                <button class="sad-btn danger-btn" style="padding:3px 10px;" onclick="deleteArticleAsAdmin('${art.id}')">🗑️ حذف</button>
            </div>
        </div>`;
    });
    html += `</div>`;
    return html;
}

function togglePublish(articleId) {
    let art = articles.find(a => a.id === articleId);
    if (art) {
        art.published = !art.published;
        saveData();
        updateStats();
        showToast(art.published ? "✅ تم نشر المقال" : "📝 تم إلغاء النشر");
        loadPage('manageArticles');
    }
}

function deleteArticleAsAdmin(articleId) {
    if (confirm("حذف هذا المقال؟")) {
        articles = articles.filter(a => a.id !== articleId);
        saveData();
        updateStats();
        showToast("🗑️ تم حذف المقال");
        loadPage('manageArticles');
    }
}

function getSiteStatsPage() {
    if (currentUser?.role !== 'chief') return "<div class='auth-form'>غير مصرح لك</div>";
    let nightCount = articles.filter(a => a.category === 'night' && a.published).length;
    let sadCount = articles.filter(a => a.category === 'sadstories' && a.published).length;
    let brokenCount = articles.filter(a => a.category === 'broken' && a.published).length;
    let totalSym = articles.reduce((sum, a) => sum + (a.sympathy || 0), 0);
    let maxCount = Math.max(nightCount, sadCount, brokenCount, 1);
    return `<div class="admin-form">
        <h2 style="color:#e8c89e;">📊 إحصائيات الموقع ومخطط بياني</h2>
        <button class="sad-btn" onclick="loadPage('dashboard')">↺ رجوع</button>
        <hr>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:1rem; text-align:center;">
            <div style="background:#1a1612; padding:1rem; border-radius:15px;"><div style="font-size:1.5rem;">📚</div><div style="font-size:1.2rem;">${articles.filter(a=>a.published).length}</div><div>مقالات منشورة</div></div>
            <div style="background:#1a1612; padding:1rem; border-radius:15px;"><div style="font-size:1.5rem;">👥</div><div style="font-size:1.2rem;">${users.length}</div><div>الأعضاء</div></div>
            <div style="background:#1a1612; padding:1rem; border-radius:15px;"><div style="font-size:1.5rem;">💔</div><div style="font-size:1.2rem;">${totalSym}</div><div>إجمالي التعاطف</div></div>
        </div>
        <div style="margin-top:1rem;">
            <p>🌙 خواطر ليلية (${nightCount})</p>
            <div class="chart-bar"><div class="chart-fill" style="width: ${(nightCount/maxCount)*100}%;"></div></div>
            <p>📖 قصص حزينة (${sadCount})</p>
            <div class="chart-bar"><div class="chart-fill" style="width: ${(sadCount/maxCount)*100}%;"></div></div>
            <p>💔 رسائل مكسورة (${brokenCount})</p>
            <div class="chart-bar"><div class="chart-fill" style="width: ${(brokenCount/maxCount)*100}%;"></div></div>
        </div>
        <div style="margin-top:1rem; background:#1a1612; padding:0.8rem; border-radius:15px;">
            <h4>🕰️ آخر المنضمين</h4>
            ${users.slice(-3).map(u => `<div>✨ ${escapeHtml(u.name)} (${u.role === 'chief' ? 'رئيس' : (u.role === 'editor' ? 'محرر' : 'كاتب')})</div>`).join('')}
        </div>
    </div>`;
}

function getWriteArticleForm() {
    return `<div class="auth-form">
        <h3 style="text-align:center;">✍️ كتابة مقال جديد</h3>
        <input type="text" id="artTitle" placeholder="عنوان المقال">
        <select id="artCategory">
            <option value="night">🌙 خواطر ليلية</option>
            <option value="sadstories">📖 قصص حزينة</option>
            <option value="broken">💔 رسائل مكسورة</option>
        </select>
        <input type="text" id="artImage" placeholder="رابط الصورة (اختياري)">
        <textarea id="artContent" rows="6" placeholder="محتوى المقال..."></textarea>
        <button class="sad-btn" onclick="submitNewArticle()" style="width:100%;">📢 نشر المقال</button>
        <button class="sad-btn" onclick="saveDraftArticle()" style="width:100%; margin-top:0.5rem;">💾 حفظ كمسودة</button>
        <button class="sad-btn" onclick="loadPage('dashboard')" style="width:100%; margin-top:0.5rem;">↺ رجوع</button>
    </div>`;
}

function submitNewArticle() {
    let title = document.getElementById('artTitle')?.value;
    let category = document.getElementById('artCategory')?.value;
    let content = document.getElementById('artContent')?.value;
    let image = document.getElementById('artImage')?.value;
    if (!title || !content) { showToast("❌ العنوان والمحتوى مطلوبان"); return; }
    let newArticle = {
        id: Date.now().toString(),
        title: title,
        author: currentUser.name,
        authorId: currentUser.id,
        content: content,
        image: image || "https://picsum.photos/id/106/400/250",
        category: category,
        published: (currentUser.role === 'chief' || currentUser.role === 'editor'),
        sympathy: 0,
        comments: [],
        createdAt: new Date().toISOString()
    };
    articles.push(newArticle);
    saveData();
    updateStats();
    showToast(newArticle.published ? "✅ تم نشر المقال" : "📝 أرسل للمراجعة");
    loadPage('dashboard');
}

function saveDraftArticle() {
    let draft = {
        id: Date.now().toString(),
        title: document.getElementById('artTitle')?.value || "مسودة",
        author: currentUser.name,
        authorId: currentUser.id,
        content: document.getElementById('artContent')?.value || "...",
        image: document.getElementById('artImage')?.value || "https://picsum.photos/id/44/400/250",
        category: document.getElementById('artCategory')?.value || "night",
        published: false,
        sympathy: 0,
        comments: []
    };
    articles.push(draft);
    saveData();
    showToast("💾 تم حفظ المسودة");
    loadPage('dashboard');
}

function getMyArticlesPage() {
    let myArticles = articles.filter(a => a.authorId === currentUser?.id);
    if (myArticles.length === 0) {
        return `<div class="auth-form"><p>لا توجد مقالات لك بعد</p><button class="sad-btn" onclick="loadPage('writeArticle')">✍️ اكتب مقالاً</button></div>`;
    }
    let html = `<div class="admin-form">
        <h2 style="color:#e8c89e;">📋 مقالاتي (${myArticles.length})</h2>
        <button class="sad-btn" onclick="loadPage('dashboard')">↺ رجوع</button>
        <hr>`;
    myArticles.forEach(art => {
        html += `<div style="border:1px solid #4a3a2a; padding:0.8rem; margin:0.8rem 0; border-radius:12px;">
            <h3>${escapeHtml(art.title)}</h3>
            <p>الحالة: ${art.published ? '✅ منشور' : '📝 مسودة'} | 💔 ${art.sympathy || 0}</p>
            <button class="sad-btn" onclick="editMyArticle('${art.id}')">✏️ تعديل</button>
            <button class="sad-btn danger-btn" onclick="deleteMyArticle('${art.id}')">🗑️ حذف</button>
        </div>`;
    });
    html += `</div>`;
    return html;
}

function editMyArticle(articleId) {
    let art = articles.find(a => a.id === articleId);
    if (art) {
        document.getElementById('artTitle').value = art.title;
        document.getElementById('artCategory').value = art.category;
        document.getElementById('artImage').value = art.image;
        document.getElementById('artContent').value = art.content;
        deleteMyArticle(articleId);
        loadPage('writeArticle');
    }
}

function deleteMyArticle(articleId) {
    if (confirm("حذف هذا المقال؟")) {
        articles = articles.filter(a => a.id !== articleId);
        saveData();
        updateStats();
        loadPage('myArticles');
        showToast("🗑️ تم حذف المقال");
    }
}

function updateNavbar() {
    let nav = document.getElementById('mainNav');
    let html = `
        <a class="nav-link" onclick="loadPage('home')">🏠 الرئيسية</a>
        <a class="nav-link" onclick="loadPage('night')">🌙 خواطر ليلية</a>
        <a class="nav-link" onclick="loadPage('sadstories')">📖 قصص حزينة</a>
        <a class="nav-link" onclick="loadPage('broken')">💔 رسائل مكسورة</a>
    `;
    if (currentUser) {
        html += `<a class="nav-link" onclick="loadPage('dashboard')">📊 حسابي</a>
                 <a class="nav-link" onclick="logout()">🚪 خروج</a>`;
    } else {
        html += `<a class="nav-link" onclick="loadPage('login')">🔐 دخول</a>
                 <a class="nav-link" onclick="loadPage('register')">📝 تسجيل</a>`;
    }
    nav.innerHTML = html;
}

function updateUserStatus() {
    let statusDiv = document.getElementById('userStatus');
    if (currentUser) {
        statusDiv.innerHTML = `${currentUser.avatar || '👤'} ${escapeHtml(currentUser.name)} | <a onclick="loadPage('dashboard')">حسابي</a> | <a onclick="logout()">خروج</a>`;
    } else {
        statusDiv.innerHTML = `👤 زائر | <a onclick="loadPage('login')">دخول</a> | <a onclick="loadPage('register')">تسجيل</a>`;
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('light-mode');
    let btn = document.querySelector('.dark-mode-toggle');
    btn.innerHTML = document.body.classList.contains('light-mode') ? '🌞' : '🌙';
    localStorage.setItem('darkMode', document.body.classList.contains('light-mode') ? 'light' : 'dark');
}

function showToast(msg) {
    let toast = document.createElement('div');
    toast.innerText = msg;
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.left = '20px';
    toast.style.background = '#2a1e14';
    toast.style.padding = '6px 14px';
    toast.style.borderRadius = '30px';
    toast.style.zIndex = '99999';
    toast.style.border = '1px solid #aa8c54';
    toast.style.fontSize = '0.75rem';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

loadData();
loadStyles();
loadPage('home');

let darkMode = localStorage.getItem('darkMode');
if (darkMode === 'light') document.body.classList.add('light-mode');