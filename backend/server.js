const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const fs = require('fs');
const { dbRun, dbGet, dbAll } = require('./db');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve static files
app.use('/frontend', express.static(path.join(__dirname, '../frontend')));
app.use('/three.js-master', express.static(path.join(__dirname, '../three.js-master')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

const JWT_SECRET = 'sieu-cap-bi-mat-2026';

// --- Middleware Authentication ---
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // { id, username, role }
        next();
    } catch (e) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

const adminMiddleware = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        return res.status(403).json({ success: false, message: 'Forbidden' });
    }
};

// --- ROUTES: AUTH ---

app.post('/api/auth/register', async (req, res) => {
    const { username, password, pin } = req.body;
    try {
        const existing = await dbGet('SELECT id FROM users WHERE username = ?', [username]);
        if (existing) return res.json({ success: false, message: 'Tên này có ný khác lụm rồi!' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const role = (username.toLowerCase() === 'admin' || username.toLowerCase() === 'himarikoharu') ? 'admin' : 'user';
        const id = 'usr_' + Date.now().toString();

        await dbRun(
            'INSERT INTO users (id, username, password, pin, balance, role) VALUES (?, ?, ?, ?, ?, ?)',
            [id, username, hashedPassword, pin, 0, role]
        );

        res.json({ success: true, message: 'Tạo tài khoản thành công! Chiến thôi.' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await dbGet('SELECT * FROM users WHERE username = ?', [username]);
        if (!user) return res.json({ success: false, message: 'Sai tài khoản hoặc mật khẩu!' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.json({ success: false, message: 'Sai tài khoản hoặc mật khẩu!' });

        // Auto upgrade to admin if username matches
        if (user.username.toLowerCase() === 'himarikoharu' && user.role !== 'admin') {
            await dbRun('UPDATE users SET role = ? WHERE id = ?', ['admin', user.id]);
            user.role = 'admin';
        }

        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

        res.json({
            success: true,
            message: 'Đăng nhập thành công!',
            token,
            user: { id: user.id, username: user.username, balance: user.balance, role: user.role }
        });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.post('/api/auth/oauth', async (req, res) => {
    const { provider, userInfo } = req.body;
    try {
        const uniqueId = userInfo.email || `${provider}_${userInfo.id}`;
        let user = await dbGet('SELECT * FROM users WHERE oauthId = ?', [uniqueId]);

        if (!user) {
            const id = 'usr_oa_' + Date.now().toString();
            await dbRun(
                `INSERT INTO users (id, oauthId, username, email, password, pin, balance, role, provider, avatar) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [id, uniqueId, userInfo.name || 'User', userInfo.email || '', 'oauth', '1234', 0, 'user', provider, userInfo.picture || '']
            );
            user = await dbGet('SELECT * FROM users WHERE id = ?', [id]);
        }

        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

        res.json({
            success: true,
            message: `Đăng nhập qua ${provider} thành công!`,
            token,
            user: { id: user.id, username: user.username, balance: user.balance, role: user.role, avatar: user.avatar }
        });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// --- ROUTES: ACCOUNTS ---

app.get('/api/accounts', async (req, res) => {
    try {
        const accounts = await dbAll('SELECT id, code, title, price, rank, skins, sold, images FROM accounts WHERE sold = 0 ORDER BY createdAt DESC');
        for (const acc of accounts) {
            acc.images = acc.images ? JSON.parse(acc.images) : [];
        }
        res.json({ success: true, accounts });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.get('/api/accounts/:id', async (req, res) => {
    try {
        const account = await dbGet('SELECT id, code, title, price, rank, skins, sold, images FROM accounts WHERE id = ?', [req.params.id]);
        if (!account) return res.json({ success: false, message: 'Account not found' });
        account.images = account.images ? JSON.parse(account.images) : [];
        res.json({ success: true, account });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.get('/api/admin/accounts', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const accounts = await dbAll('SELECT * FROM accounts ORDER BY createdAt DESC');
        for (const acc of accounts) {
            acc.images = acc.images ? JSON.parse(acc.images) : [];
        }
        res.json({ success: true, accounts });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.post('/api/admin/accounts', authMiddleware, adminMiddleware, async (req, res) => {
    const { accounts } = req.body;
    try {
        for (const a of accounts) {
            const id = 'acc_' + Date.now().toString() + Math.random().toString(36).substring(7);
            const priceNum = parseInt(String(a.price).replace(/[^0-9]/g, '')) || 0;
            const code = a.code || id.substring(4, 12);
            
            let savedImages = [];
            if (a.images && Array.isArray(a.images)) {
                for (const b64 of a.images) {
                    const match = b64.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);
                    if (match) {
                        const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
                        const buffer = Buffer.from(match[2], 'base64');
                        const filename = `acc_img_${Date.now()}_${Math.random().toString(36).substring(7)}.${ext}`;
                        fs.writeFileSync(path.join(__dirname, 'uploads', filename), buffer);
                        savedImages.push(filename);
                    }
                }
            }

            await dbRun(
                `INSERT INTO accounts (id, code, title, price, username, password, rank, skins, sold, images, createdAt) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`,
                [id, code, a.title, priceNum, a.username, a.password, a.rank, a.skins, JSON.stringify(savedImages), Date.now()]
            );
        }
        res.json({ success: true, message: `Đăng tải thành công ${accounts.length} tài khoản!` });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.delete('/api/admin/accounts/:id', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        await dbRun('DELETE FROM accounts WHERE id = ?', [req.params.id]);
        res.json({ success: true, message: 'Đã xóa tài khoản vĩnh viễn!' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.get('/api/profile/purchases', authMiddleware, async (req, res) => {
    try {
        const accounts = await dbAll('SELECT * FROM accounts WHERE ownerId = ? ORDER BY createdAt DESC', [req.user.id]);
        for (const acc of accounts) {
            acc.images = acc.images ? JSON.parse(acc.images) : [];
        }
        res.json({ success: true, purchases: accounts });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.post('/api/accounts/purchase', authMiddleware, async (req, res) => {
    const { accountId } = req.body;
    try {
        const user = await dbGet('SELECT * FROM users WHERE id = ?', [req.user.id]);
        const acc = await dbGet('SELECT * FROM accounts WHERE id = ?', [accountId]);

        if (!acc || acc.sold) return res.json({ success: false, message: 'Acc đã có ný khác chốt trước rồi!' });
        if (user.balance < acc.price) return res.json({ success: false, message: 'Ví hết lúa rồi ný ơi, nạp thêm đi!' });

        await dbRun('UPDATE users SET balance = balance - ? WHERE id = ?', [acc.price, user.id]);
        await dbRun('UPDATE accounts SET sold = 1, ownerId = ? WHERE id = ?', [user.id, accountId]);

        res.json({ success: true, message: 'Lụm acc thành công! Vào lịch sử để xem nha.' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.post('/api/accounts/reveal', authMiddleware, async (req, res) => {
    const { accountId, pin } = req.body;
    try {
        const user = await dbGet('SELECT * FROM users WHERE id = ?', [req.user.id]);
        if (user.pin !== pin) return res.json({ success: false, message: 'PIN sai rồi ný ơi!' });

        const acc = await dbGet('SELECT * FROM accounts WHERE id = ? AND ownerId = ?', [accountId, user.id]);
        if (!acc) return res.json({ success: false, message: 'Không tìm thấy tài khoản!' });

        res.json({ success: true, account_user: acc.username, account_pass: acc.password });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// --- ROUTES: PROFILE ---
app.get('/api/profile', authMiddleware, async (req, res) => {
    try {
        const user = await dbGet('SELECT id, username, balance, role, avatar, provider, twoFactorEnabled FROM users WHERE id = ?', [req.user.id]);
        if (!user) return res.json({ success: false, message: 'User not found' });
        
        const accounts = await dbAll('SELECT id, code, title, price, rank, skins, createdAt FROM accounts WHERE ownerId = ? ORDER BY createdAt DESC', [user.id]);
        
        res.json({ success: true, user, accounts });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// --- ROUTES: DEPOSIT ---
app.post('/api/deposit/request', authMiddleware, async (req, res) => {
    try {
        const { amount } = req.body;
        if (!amount || amount < 10000) return res.status(400).json({ success: false, message: 'Số tiền không hợp lệ' });

        const requestId = 'req_' + Date.now();
        await dbRun(
            'INSERT INTO deposit_requests (id, userId, username, amount, createdAt) VALUES (?, ?, ?, ?, ?)',
            [requestId, req.user.id, req.user.username, amount, Date.now()]
        );

        res.json({ success: true, message: 'Yêu cầu nạp tiền đã được gửi. Vui lòng chờ admin duyệt.' });
    } catch (e) {
        res.status(500).json({ success: false, message: 'Lỗi server' });
    }
});

// Mock POST to /api/deposit/card-submit
app.post('/api/deposit/card-submit', authMiddleware, async (req, res) => {
    try {
        const { network, amount, pin, serial } = req.body;
        if (!network || !amount || !pin || !serial) {
            return res.status(400).json({ success: false, message: 'Vui lòng nhập đủ thông tin thẻ' });
        }

        const requestId = 'card_' + Date.now();
        // Save request status locally (mocking partner DB)
        await dbRun(
            'INSERT INTO deposit_requests (id, userId, username, amount, status, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
            [requestId, req.user.id, req.user.username, amount, 'pending', Date.now()]
        );

        // Simulate sending to partner
        // const partnerId = process.env.CARD_PARTNER_ID;
        // const partnerKey = process.env.CARD_PARTNER_API_KEY;
        const callbackUrl = process.env.CARD_CALLBACK_URL || 'http://localhost:5000/api/deposit/card-callback';

        // Simulate partner processing delay (5 seconds) and webhook trigger
        setTimeout(async () => {
            try {
                // Mock webhook payload
                const payload = {
                    status: 'success',
                    request_id: requestId,
                    declared_value: amount,
                    value: amount,
                    amount: amount * 0.8, // 20% fee
                    message: 'Gạch thẻ thành công'
                };
                
                // Use native fetch to simulate webhook callback
                await fetch(callbackUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
            } catch (err) {
                console.error('Lỗi khi giả lập Webhook:', err.message);
            }
        }, 5000);

        res.json({ success: true, message: 'Thẻ đang được hệ thống xử lý (Auto 5s). Vui lòng chờ!' });
    } catch (e) {
        res.status(500).json({ success: false, message: 'Lỗi server' });
    }
});

// Webhook for Card Callback
app.post('/api/deposit/card-callback', async (req, res) => {
    try {
        const { status, request_id, amount } = req.body;
        
        const request = await dbGet('SELECT * FROM deposit_requests WHERE id = ?', [request_id]);
        if (!request || request.status !== 'pending') {
            return res.status(200).send('OK'); // Return OK to partner to stop retrying
        }

        if (status === 'success') {
            await dbRun('UPDATE deposit_requests SET status = ? WHERE id = ?', ['approved', request_id]);
            await dbRun('UPDATE users SET balance = balance + ? WHERE id = ?', [amount, request.userId]);
            console.log(`[Webhook] Nạp thẻ thành công: +${amount} Lúa cho ${request.username}`);
        } else {
            await dbRun('UPDATE deposit_requests SET status = ? WHERE id = ?', ['rejected', request_id]);
            console.log(`[Webhook] Thẻ lỗi (sai mệnh giá/pin) cho req ${request_id}`);
        }
        res.status(200).send('OK');
    } catch (e) {
        console.error('Webhook error:', e);
        res.status(500).send('Error');
    }
});

app.get('/api/admin/deposits', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const requests = await dbAll('SELECT * FROM deposit_requests ORDER BY createdAt DESC');
        res.json({ success: true, requests });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.post('/api/admin/deposits/:id/approve', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const request = await dbGet('SELECT * FROM deposit_requests WHERE id = ?', [req.params.id]);
        if (!request || request.status !== 'pending') return res.json({ success: false, message: 'Yêu cầu không hợp lệ!' });

        await dbRun('UPDATE deposit_requests SET status = ? WHERE id = ?', ['approved', request.id]);
        await dbRun('UPDATE users SET balance = balance + ? WHERE id = ?', [request.amount, request.userId]);

        res.json({ success: true, message: 'Đã duyệt nạp lúa thành công!' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.post('/api/admin/deposits/:id/reject', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const request = await dbGet('SELECT * FROM deposit_requests WHERE id = ?', [req.params.id]);
        if (!request || request.status !== 'pending') return res.json({ success: false, message: 'Yêu cầu không hợp lệ!' });

        await dbRun('UPDATE deposit_requests SET status = ? WHERE id = ?', ['rejected', request.id]);
        res.json({ success: true, message: 'Đã từ chối yêu cầu nạp tiền!' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

app.get('/api/recent-purchases', async (req, res) => {
    try {
        const soldAccs = await dbAll('SELECT title, price, ownerId FROM accounts WHERE sold = 1 ORDER BY createdAt DESC LIMIT 15');
        const purchases = [];
        for (const a of soldAccs) {
            const u = await dbGet('SELECT username FROM users WHERE id = ?', [a.ownerId]);
            purchases.push({ buyerName: u ? u.username : 'Ẩn danh', accountTitle: a.title, price: a.price + 'K' });
        }
        res.json({ success: true, purchases });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend Server is running on port ${PORT}`);
    // Auto open browser on local dev
    if (!process.env.RENDER && !process.env.VERCEL) {
        const { exec } = require('child_process');
        const url = `http://localhost:${PORT}`;
        const start = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start' : 'xdg-open';
        exec(`${start} ${url}`, () => {});
    }
});
