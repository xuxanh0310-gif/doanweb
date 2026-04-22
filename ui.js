// User Authentication System
function initializeUserAuth() {
    const currentUser = getCurrentUser();
    updateHeaderUI(currentUser);
}

function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

function updateHeaderUI(currentUser) {
    const headerActions = document.querySelector('.header-actions');
    if (headerActions) {
        if (currentUser) {
            headerActions.innerHTML = `
                <span class="user-welcome">Xin chào, ${currentUser.name}</span>
                <a href="javascript:void(0)" class="btn-pill btn-dark" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i> Đăng xuất
                </a>
                <a href="dat-hang.html" class="btn-pill btn-dark">
                    <i class="fas fa-shopping-cart"></i> Giỏ hàng
                </a>
            `;
        } else {
            headerActions.innerHTML = `
                <a href="dang-nhap.html" class="btn-pill btn-dark"><i class="fas fa-user"></i> Đăng ký</a>
                <a href="dat-hang.html" class="btn-pill btn-dark"><i class="fas fa-shopping-cart"></i> Giỏ hàng</a>
            `;
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    updateHeaderUI(null);
    alert('Đăng xuất thành công!');
    window.location.href = 'index.html';
}
