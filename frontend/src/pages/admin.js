import { api } from '../utils/data.js';

export class AdminPage {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.user = JSON.parse(localStorage.getItem('ff_user'));
        this.token = localStorage.getItem('ff_token');
        this.parsedAccounts = [];
    }

    async render() {
        if (!this.container) return;

        if (!this.user || !this.token || this.user.role !== 'admin') {
            this.container.innerHTML = `
                <div style="min-height: calc(100vh - 100px); display: flex; align-items: center; justify-content: center;">
                    <div class="glass-panel" style="padding: 40px; border-radius: 24px; text-align: center;">
                        <h2 class="text-heading-lg" style="color: #ef4444; margin-bottom: 16px;">Từ Chối Truy Cập</h2>
                        <p class="text-body text-muted">Chỉ có Admin mới được vào khu vực này!</p>
                        <a href="#/" class="btn btn-primary" style="display: inline-block; margin-top: 24px;">Về Trang Chủ</a>
                    </div>
                </div>
            `;
            return;
        }

        this.container.innerHTML = `
            <div style="min-height: calc(100vh - 100px); padding: 40px 20px; max-width: 1200px; margin: 0 auto;">
                
                <!-- Header -->
                <div style="margin-bottom: 32px; position: relative;">
                    <h2 class="text-heading-xl text-gradient-peach" style="margin-bottom: 8px;">Trạm Vũ Trụ Admin</h2>
                    <p class="text-caption text-muted">Quản trị toàn bộ số lượng Acc và Giao Dịch trên hệ thống</p>
                    <button id="btn-admin-logout" class="btn" style="position: absolute; top: 0px; right: 0px; background: transparent; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 6px 16px; font-size: 0.8rem;">Đăng Xuất</button>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
                    <!-- Left Panel: Input Area -->
                    <div class="glass-panel" style="padding: 24px; border-radius: 16px; display: flex; flex-direction: column;">
                        
                        <!-- Tabs Header -->
                        <div style="display: flex; gap: 12px; margin-bottom: 24px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 12px;">
                            <button class="tab-btn active" data-tab="tab-manual">Nhập Thủ Công</button>
                            <button class="tab-btn" data-tab="tab-excel">Dán từ Excel</button>
                        </div>

                        <!-- Tab 1: Manual Form -->
                        <div id="tab-manual" class="tab-content" style="display: flex; flex-direction: column; gap: 16px; flex-grow: 1;">
                            <div>
                                <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Tiêu đề Acc</label>
                                <input type="text" id="manual-title" class="glass-input" placeholder="Ví dụ: Acc Thách Đấu VIP" style="width: 100%; padding: 12px;">
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                                <div>
                                    <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Tên đăng nhập</label>
                                    <input type="text" id="manual-user" class="glass-input" placeholder="Tên đăng nhập" style="width: 100%; padding: 12px;">
                                </div>
                                <div>
                                    <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Mật khẩu</label>
                                    <input type="text" id="manual-pass" class="glass-input" placeholder="Mật khẩu game" style="width: 100%; padding: 12px;">
                                </div>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                                <div>
                                    <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Rank</label>
                                    <input type="text" id="manual-rank" class="glass-input" placeholder="VD: Thách Đấu" style="width: 100%; padding: 12px;">
                                </div>
                                <div>
                                    <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Số Skin</label>
                                    <input type="number" id="manual-skins" class="glass-input" placeholder="VD: 120" style="width: 100%; padding: 12px;">
                                </div>
                            </div>
                            <div>
                                <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Hình Ảnh (Chọn nhiều ảnh)</label>
                                <input type="file" id="manual-images" multiple accept="image/*" class="glass-input" style="width: 100%; padding: 8px; color: var(--text-primary);">
                                <div id="manual-images-preview" style="display: flex; gap: 8px; margin-top: 8px; overflow-x: auto; padding-bottom: 4px;"></div>
                            </div>
                            <div>
                                <label class="text-caption" style="display: block; margin-bottom: 8px; color: var(--text-secondary);">Giá bán (Lúa)</label>
                                <input type="text" id="manual-price" class="glass-input" placeholder="VD: 500000" style="width: 100%; padding: 12px;">
                            </div>
                            <div style="flex-grow: 1;"></div>
                            <button class="btn btn-outline" id="btn-add-manual" style="width: 100%; padding: 12px; border-radius: 12px; border-color: rgba(167, 139, 250, 0.4); color: var(--accent-secondary);">Review Acc Này 👉</button>
                        </div>

                        <!-- Tab 2: Excel Paste -->
                        <div id="tab-excel" class="tab-content" style="display: none; flex-direction: column; flex-grow: 1;">
                            <div style="margin-bottom: 16px;">
                                <p class="text-caption" style="color: var(--text-muted); margin-bottom: 4px;">Copy cột từ Excel / Google Sheet và dán vào đây:</p>
                                <code style="background: rgba(0,0,0,0.3); padding: 4px 8px; border-radius: 4px; font-size: 0.75rem; color: var(--text-secondary);">Tiêu đề | Tên đăng nhập | Mật khẩu | Rank | Số Skin | Giá</code>
                            </div>
                            <textarea id="bulk-input" class="glass-input" style="width: 100%; flex-grow: 1; min-height: 200px; padding: 16px; font-family: monospace; font-size: 0.85rem; line-height: 1.5; resize: vertical; margin-bottom: 16px;" placeholder="Dán dữ liệu (Paste) từ bảng tính vào đây..."></textarea>
                            <button class="btn btn-outline" id="btn-review" style="width: 100%; padding: 12px; border-radius: 12px; border-color: rgba(167, 139, 250, 0.4); color: var(--accent-secondary);">Review Data 👉</button>
                        </div>

                    </div>

                    <!-- Right Panel: Preview -->
                    <div class="glass-panel" style="padding: 24px; border-radius: 16px; display: flex; flex-direction: column;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                            <h3 class="text-heading-md">Bảng Rà Soát (Preview)</h3>
                            <button id="btn-clear-preview" class="btn" style="background: transparent; border: none; color: #F87171; padding: 4px 8px; font-size: 0.8rem; cursor: pointer;">Xóa Trắng</button>
                        </div>
                        
                        <div style="flex-grow: 1; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.05); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column;">
                            <div style="display: grid; grid-template-columns: 80px 2fr 1fr 1fr; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 0.75rem; color: var(--text-muted);">
                                <div>Trạng Thái</div>
                                <div>Tiêu đề</div>
                                <div>Rank</div>
                                <div>Giá (Lúa)</div>
                            </div>
                            
                            <div id="preview-container" style="flex-grow: 1; overflow-y: auto; max-height: 320px; padding: 12px 16px; font-size: 0.85rem;">
                                <div style="color: var(--text-muted); text-align: center; margin-top: 40px;">Chưa có dữ liệu. Hãy thêm từ Form hoặc dán Excel.</div>
                            </div>
                        </div>

                        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px;">
                            <span class="text-caption text-muted" id="parse-count">Đang chờ: 0 Acc</span>
                            <button class="btn btn-cta btn-shimmer" id="btn-submit-bulk" style="padding: 12px 24px; border-radius: 12px; font-weight: bold; pointer-events: none; opacity: 0.5;">Phóng Lên Shop 🚀</button>
                        </div>
                    </div>
                </div>

                <!-- Bottom Panel: Danh Sách Đang Bán -->
                <div class="glass-panel" style="padding: 24px; border-radius: 16px;">
                    <h3 class="text-heading-md" style="margin-bottom: 24px;">Danh Sách Đang Bán (Mô Phỏng)</h3>
                    
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; text-align: left;">
                            <thead>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); color: var(--text-muted); font-size: 0.8rem;">
                                    <th style="padding: 12px 8px; font-weight: normal;">Trạng Thái</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Mã Số</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Tài Khoản</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Mật Khẩu</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Giá Bán</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Thao Tác</th>
                                </tr>
                            </thead>
                            <tbody id="admin-acc-list">
                                <tr>
                                    <td colspan="6" style="text-align: center; padding: 30px; color: var(--text-muted);">Đang tải dữ liệu...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <!-- Bottom Panel: Duyệt Nạp Tiền -->
                <div class="glass-panel animate-slide-up" style="padding: 24px; border-radius: 16px; margin-top: 32px;">
                    <h3 class="text-heading-md text-gradient-peach" style="margin-bottom: 24px; display: flex; align-items: center; gap: 8px;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                        Duyệt Nạp Lúa (Chuyển Khoản)
                    </h3>
                    
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; text-align: left;">
                            <thead>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); color: var(--text-muted); font-size: 0.8rem;">
                                    <th style="padding: 12px 8px; font-weight: normal;">Mã Yêu Cầu</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Người Nạp</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Số Tiền (Lúa)</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Thời Gian</th>
                                    <th style="padding: 12px 8px; font-weight: normal;">Trạng Thái</th>
                                    <th style="padding: 12px 8px; font-weight: normal; text-align: right;">Hành Động</th>
                                </tr>
                            </thead>
                            <tbody id="admin-deposit-list">
                                <tr>
                                    <td colspan="6" style="text-align: center; padding: 30px; color: var(--text-muted);">Đang tải dữ liệu nạp tiền...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
            <style>
                .preview-row {
                    display: grid; grid-template-columns: 80px 2fr 1fr 1fr; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.02);
                }
                .preview-row:last-child { border-bottom: none; }
                .preview-error { color: #F87171; font-size: 0.75rem; grid-column: 1 / -1; margin-top: 4px; }
                
                .tab-btn {
                    background: transparent;
                    border: none;
                    color: var(--text-muted);
                    font-size: 0.9rem;
                    font-weight: 500;
                    cursor: pointer;
                    padding: 8px 12px;
                    border-radius: 8px;
                    transition: all 0.2s;
                }
                .tab-btn.active {
                    color: white;
                    background: rgba(167, 139, 250, 0.2);
                }
                .tab-btn:hover:not(.active) {
                    color: white;
                }
            </style>
        `;

        this.bindEvents();
        this.loadAccountsList();
        this.loadDepositRequests();
    }

    bindEvents() {
        // Logout
        const btnLogout = document.getElementById('btn-admin-logout');
        if (btnLogout) {
            btnLogout.addEventListener('click', () => {
                localStorage.removeItem('ff_token');
                localStorage.removeItem('ff_user');
                window.dispatchEvent(new Event('userStateChange'));
                window.location.hash = '#/';
            });
        }

        // Tabs Logic
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.style.display = 'none');
                
                btn.classList.add('active');
                const targetId = btn.getAttribute('data-tab');
                const targetTab = document.getElementById(targetId);
                if (targetTab) {
                    targetTab.style.display = 'flex';
                }
            });
        });

        const btnReview = document.getElementById('btn-review');
        const bulkInput = document.getElementById('bulk-input');
        const btnAddManual = document.getElementById('btn-add-manual');
        const btnClearPreview = document.getElementById('btn-clear-preview');
        const previewContainer = document.getElementById('preview-container');
        const parseCount = document.getElementById('parse-count');
        const btnSubmit = document.getElementById('btn-submit-bulk');

        // Clear Preview
        if (btnClearPreview) {
            btnClearPreview.addEventListener('click', () => {
                this.parsedAccounts = [];
                this.renderPreviewList();
            });
        }

        // Tab 1: Manual Image Preview
        const manualImages = document.getElementById('manual-images');
        const manualImagesPreview = document.getElementById('manual-images-preview');
        let currentBase64Images = [];

        if (manualImages) {
            manualImages.addEventListener('change', (e) => {
                currentBase64Images = [];
                manualImagesPreview.innerHTML = '';
                for (const file of e.target.files) {
                    if (file.size > 5 * 1024 * 1024) {
                        alert('Ảnh ' + file.name + ' quá lớn (>5MB).');
                        continue;
                    }
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        currentBase64Images.push(event.target.result);
                        const img = document.createElement('img');
                        img.src = event.target.result;
                        img.style.width = '50px';
                        img.style.height = '50px';
                        img.style.objectFit = 'cover';
                        img.style.borderRadius = '6px';
                        manualImagesPreview.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        // Tab 1: Manual Add
        if (btnAddManual) {
            btnAddManual.addEventListener('click', () => {
                const acc = {
                    title: document.getElementById('manual-title').value.trim(),
                    username: document.getElementById('manual-user').value.trim(),
                    password: document.getElementById('manual-pass').value.trim(),
                    rank: document.getElementById('manual-rank').value.trim() || 'Unranked',
                    skins: parseInt(document.getElementById('manual-skins').value) || 0,
                    price: document.getElementById('manual-price').value.replace(/[^0-9]/g, ''),
                    images: [...currentBase64Images]
                };

                if (!acc.title || !acc.username || !acc.password || !acc.price) {
                    alert("Vui lòng điền các thông tin bắt buộc (Tiêu đề, Tài khoản, Mật khẩu, Giá)!");
                    return;
                }

                this.parsedAccounts.push(acc);
                this.renderPreviewList();

                // Reset form
                document.getElementById('manual-title').value = '';
                document.getElementById('manual-user').value = '';
                document.getElementById('manual-pass').value = '';
                document.getElementById('manual-rank').value = '';
                document.getElementById('manual-skins').value = '';
                document.getElementById('manual-price').value = '';
                if (manualImages) manualImages.value = '';
                if (manualImagesPreview) manualImagesPreview.innerHTML = '';
                currentBase64Images = [];
            });
        }

        // Tab 2: Excel Review
        if (btnReview) {
            btnReview.addEventListener('click', () => {
                const text = bulkInput.value.trim();
                if (!text) {
                    alert("Bạn chưa nhập dữ liệu nào cả!");
                    return;
                }

                const lines = text.split('\n');
                let errorLines = 0;

                lines.forEach((line) => {
                    const trimmed = line.trim();
                    if (!trimmed) return;
                    
                    // Split by either Tab (\t) or Pipe (|)
                    const parts = trimmed.split(/\t|\|/).map(s => s.trim());
                    if (parts.length >= 6) {
                        const acc = {
                            title: parts[0],
                            username: parts[1],
                            password: parts[2],
                            rank: parts[3],
                            skins: parseInt(parts[4]) || 0,
                            price: parts[5].replace(/[^0-9]/g, '')
                        };
                        
                        if (!acc.title || !acc.username || !acc.password || !acc.price) {
                            errorLines++;
                        } else {
                            this.parsedAccounts.push(acc);
                        }
                    } else {
                        errorLines++;
                    }
                });

                if (errorLines > 0) {
                    alert(`Đã bỏ qua ${errorLines} dòng bị lỗi (thiếu cột hoặc thiếu dữ liệu). Các dòng chuẩn đã được thêm vào Preview.`);
                }
                
                bulkInput.value = ''; // clear textarea after successful parse
                this.renderPreviewList();
            });
        }

        if (btnSubmit) {
            btnSubmit.addEventListener('click', async () => {
                if (this.parsedAccounts.length === 0) return;

                const originalText = btnSubmit.innerHTML;
                btnSubmit.innerHTML = 'Đang phóng... 🚀';
                btnSubmit.style.pointerEvents = 'none';

                try {
                    const data = await api.createAccounts({ accounts: this.parsedAccounts }, this.token);
                    if (data.success) {
                        alert(`Đã phóng thành công ${this.parsedAccounts.length} tài khoản lên Shop!`);
                        this.parsedAccounts = [];
                        this.renderPreviewList();
                        // Refresh list
                        this.loadAccountsList();
                    } else {
                        alert('Lỗi: ' + data.message);
                    }
                } catch (err) {
                    alert('Lỗi kết nối server!');
                } finally {
                    btnSubmit.innerHTML = originalText;
                    btnSubmit.style.pointerEvents = 'auto';
                }
            });
        }
    }

    renderPreviewList() {
        const previewContainer = document.getElementById('preview-container');
        const parseCount = document.getElementById('parse-count');
        const btnSubmit = document.getElementById('btn-submit-bulk');

        if (this.parsedAccounts.length === 0) {
            previewContainer.innerHTML = '<div style="color: var(--text-muted); text-align: center; margin-top: 40px;">Chưa có dữ liệu. Hãy thêm từ Form hoặc dán Excel.</div>';
            parseCount.innerText = 'Đang chờ: 0 Acc';
            btnSubmit.style.pointerEvents = 'none';
            btnSubmit.style.opacity = '0.5';
            return;
        }

        let html = '';
        this.parsedAccounts.forEach((acc) => {
            html += `
                <div class="preview-row">
                    <div style="color: var(--accent-success);">Hợp lệ</div>
                    <div style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-right: 8px;">${acc.title}</div>
                    <div>${acc.rank}</div>
                    <div style="color: var(--accent-cta); font-weight: bold;">${Number(acc.price).toLocaleString('vi-VN')}</div>
                </div>
            `;
        });
        previewContainer.innerHTML = html;
        parseCount.innerText = `Đang chờ: ${this.parsedAccounts.length} Acc`;
        
        btnSubmit.style.pointerEvents = 'auto';
        btnSubmit.style.opacity = '1';
        
        // Scroll to bottom
        previewContainer.scrollTop = previewContainer.scrollHeight;
    }

    async loadAccountsList() {
        const tbody = document.getElementById('admin-acc-list');
        if (!tbody) return;

        try {
            const data = await api.getAllAccounts(this.token);
            if (data.success) {
                if (data.accounts.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: var(--text-muted);">Chưa có tài khoản nào trên hệ thống.</td></tr>';
                    return;
                }

                let html = '';
                data.accounts.forEach(acc => {
                    const isSold = acc.sold;
                    const statusDot = isSold ? '<span style="color: #F87171;">●</span> Đã Bán' : '<span style="color: #34D399;">●</span> Có Sẵn';
                    const code = acc.code || acc.id.substring(0, 8);
                    const formattedPrice = Number(acc.price).toLocaleString('vi-VN');
                    
                    const passHidden = acc.password.replace(/./g, '*');

                    html += `
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                            <td style="padding: 12px 8px; font-weight: 500;">${statusDot}</td>
                            <td style="padding: 12px 8px; color: rgba(255,255,255,0.6);">#${code}</td>
                            <td style="padding: 12px 8px;">${acc.username}</td>
                            <td style="padding: 12px 8px; letter-spacing: 2px;">${passHidden}</td>
                            <td style="padding: 12px 8px;">${formattedPrice}</td>
                            <td style="padding: 12px 8px;">
                                <button class="btn-delete-acc" data-id="${acc.id}" style="background: transparent; border: none; color: #F87171; cursor: pointer; text-decoration: underline; font-size: 0.85rem;">Xóa</button>
                            </td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;

                const deleteBtns = tbody.querySelectorAll('.btn-delete-acc');
                deleteBtns.forEach(btn => {
                    btn.addEventListener('click', async (e) => {
                        const id = e.target.getAttribute('data-id');
                        if (confirm('Bạn có chắc chắn muốn XÓA VĨNH VIỄN tài khoản này không?')) {
                            const originalText = e.target.innerText;
                            e.target.innerText = 'Đang xóa...';
                            e.target.style.pointerEvents = 'none';

                            try {
                                const res = await api.deleteAccount({ accountId: id }, this.token);
                                if (res.success) {
                                    this.loadAccountsList();
                                } else {
                                    alert('Lỗi: ' + res.message);
                                    e.target.innerText = originalText;
                                    e.target.style.pointerEvents = 'auto';
                                }
                            } catch (err) {
                                alert('Lỗi kết nối server!');
                                e.target.innerText = originalText;
                                e.target.style.pointerEvents = 'auto';
                            }
                        }
                    });
                });

            } else {
                tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 30px; color: #F87171;">Lỗi tải dữ liệu: ${data.message}</td></tr>`;
            }
        } catch (e) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #F87171;">Lỗi kết nối Server!</td></tr>';
        }
    }

    async loadDepositRequests() {
        const tbody = document.getElementById('admin-deposit-list');
        if (!tbody) return;

        try {
            const data = await api.getDepositRequests(this.token);
            if (data.success) {
                if (data.requests.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: var(--text-muted);">Chưa có yêu cầu nạp tiền nào.</td></tr>';
                    return;
                }

                let html = '';
                data.requests.forEach(req => {
                    let statusHtml = '';
                    let actionsHtml = '';

                    if (req.status === 'pending') {
                        statusHtml = '<span style="color: var(--accent-warning); background: rgba(251,191,36,0.1); padding: 4px 8px; border-radius: 12px; font-size: 0.75rem;">Đang chờ duyệt</span>';
                        actionsHtml = `
                            <button class="btn-approve-dep" data-id="${req.id}" style="background: rgba(52,211,153,0.1); border: 1px solid var(--accent-success); color: var(--accent-success); cursor: pointer; padding: 4px 12px; border-radius: 8px; font-size: 0.8rem; margin-right: 8px;">Duyệt</button>
                            <button class="btn-reject-dep" data-id="${req.id}" style="background: rgba(244,63,94,0.1); border: 1px solid var(--accent-cta); color: var(--accent-cta); cursor: pointer; padding: 4px 12px; border-radius: 8px; font-size: 0.8rem;">Từ chối</button>
                        `;
                    } else if (req.status === 'approved') {
                        statusHtml = '<span style="color: var(--accent-success); background: rgba(52,211,153,0.1); padding: 4px 8px; border-radius: 12px; font-size: 0.75rem;">Đã duyệt</span>';
                        actionsHtml = '<span style="color: var(--text-muted); font-size: 0.8rem;">Không</span>';
                    } else {
                        statusHtml = '<span style="color: var(--accent-cta); background: rgba(244,63,94,0.1); padding: 4px 8px; border-radius: 12px; font-size: 0.75rem;">Đã từ chối</span>';
                        actionsHtml = '<span style="color: var(--text-muted); font-size: 0.8rem;">Không</span>';
                    }

                    const timeStr = new Date(req.createdAt).toLocaleString('vi-VN');
                    const formattedAmount = Number(req.amount).toLocaleString('vi-VN');

                    html += `
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                            <td style="padding: 12px 8px; color: rgba(255,255,255,0.6); font-family: var(--font-mono); font-size: 0.85rem;">#${req.id.substring(4, 12)}</td>
                            <td style="padding: 12px 8px; font-weight: bold;">${req.username}</td>
                            <td style="padding: 12px 8px; color: var(--accent-success); font-weight: bold;">+${formattedAmount}</td>
                            <td style="padding: 12px 8px; font-size: 0.85rem; color: var(--text-muted);">${timeStr}</td>
                            <td style="padding: 12px 8px;">${statusHtml}</td>
                            <td style="padding: 12px 8px; text-align: right;">${actionsHtml}</td>
                        </tr>
                    `;
                });
                tbody.innerHTML = html;

                // Bind actions
                const approveBtns = tbody.querySelectorAll('.btn-approve-dep');
                approveBtns.forEach(btn => {
                    btn.addEventListener('click', async (e) => {
                        if (!confirm('Xác nhận ĐÃ NHẬN ĐƯỢC TIỀN và duyệt cộng lúa cho user này?')) return;
                        const reqId = e.target.getAttribute('data-id');
                        const originalText = e.target.innerText;
                        e.target.innerText = '...';
                        e.target.style.pointerEvents = 'none';

                        try {
                            const res = await api.approveDeposit(reqId, this.token);
                            if (res.success) {
                                alert(res.message);
                                this.loadDepositRequests();
                            } else {
                                alert('Lỗi: ' + res.message);
                                e.target.innerText = originalText;
                                e.target.style.pointerEvents = 'auto';
                            }
                        } catch (err) {
                            alert('Lỗi kết nối server');
                            e.target.innerText = originalText;
                            e.target.style.pointerEvents = 'auto';
                        }
                    });
                });

                const rejectBtns = tbody.querySelectorAll('.btn-reject-dep');
                rejectBtns.forEach(btn => {
                    btn.addEventListener('click', async (e) => {
                        if (!confirm('Từ chối yêu cầu này (Không cộng tiền)?')) return;
                        const reqId = e.target.getAttribute('data-id');
                        const originalText = e.target.innerText;
                        e.target.innerText = '...';
                        e.target.style.pointerEvents = 'none';

                        try {
                            const res = await api.rejectDeposit(reqId, this.token);
                            if (res.success) {
                                alert(res.message);
                                this.loadDepositRequests();
                            } else {
                                alert('Lỗi: ' + res.message);
                                e.target.innerText = originalText;
                                e.target.style.pointerEvents = 'auto';
                            }
                        } catch (err) {
                            alert('Lỗi kết nối server');
                            e.target.innerText = originalText;
                            e.target.style.pointerEvents = 'auto';
                        }
                    });
                });

            } else {
                tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 30px; color: #F87171;">Lỗi tải dữ liệu: ${data.message}</td></tr>`;
            }
        } catch (e) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #F87171;">Lỗi kết nối Server!</td></tr>';
        }
    }
}
