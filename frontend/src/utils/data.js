const API_BASE = '/api';

const request = async (endpoint, method = 'GET', body = null, token = null) => {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const config = { method, headers };
    if (body) config.body = JSON.stringify(body);

    try {
        const res = await fetch(`${API_BASE}${endpoint}`, config);
        return await res.json();
    } catch (err) {
        return { success: false, message: 'Lỗi kết nối Server Backend!' };
    }
};

export const api = {
    async register({ username, password, pin }) {
        return request('/auth/register', 'POST', { username, password, pin });
    },

    async login({ username, password }) {
        return request('/auth/login', 'POST', { username, password });
    },

    async realOAuthLogin({ provider, userInfo }) {
        return request('/auth/oauth', 'POST', { provider, userInfo });
    },

    async getAccounts() {
        return request('/accounts', 'GET');
    },

    async getAccount(id) {
        return request(`/accounts/${id}`, 'GET');
    },

    async getAllAccounts(token) {
        return request('/admin/accounts', 'GET', null, token);
    },

    async getRecentPurchases() {
        return request('/recent-purchases', 'GET');
    },

    async getMyPurchases(token) {
        return request('/profile/purchases', 'GET', null, token);
    },

    async purchaseAccount({ accountId }, token) {
        return request('/accounts/purchase', 'POST', { accountId }, token);
    },

    async getProfile(token) {
        return request('/profile', 'GET', null, token);
    },

    async revealPass({ accountId, pin }, token) {
        return request('/accounts/reveal', 'POST', { accountId, pin }, token);
    },

    async getBankInfo() {
        return {
            success: true,
            bankId: 'MB',
            accountNo: '0985386977',
            accountName: 'BUI BA DAT',
            defaultQr: 'https://media.discordapp.net/attachments/1496834629649436682/1513019124123697162/1JPV0PKO8_D5OBKS.jpg?ex=6a26345d&is=6a24e2dd&hm=15fdf5614d56073d7d6d0f1cf90223d8d4a6e18da82ad44e2dcad7f6ffde763d&=&format=webp&width=436&height=943'
        };
    },

    async createAccounts({ accounts }, token) {
        return request('/admin/accounts', 'POST', { accounts }, token);
    },

    async deleteAccount({ accountId }, token) {
        return request(`/admin/accounts/${accountId}`, 'DELETE', null, token);
    },

    async requestDeposit({ amount }, token) {
        return request('/deposit/request', 'POST', { amount }, token);
    },

    async getDepositRequests(token) {
        return request('/admin/deposits', 'GET', null, token);
    },

    async approveDeposit(requestId, token) {
        return request(`/admin/deposits/${requestId}/approve`, 'POST', null, token);
    },

    async rejectDeposit(requestId, token) {
        return request(`/admin/deposits/${requestId}/reject`, 'POST', null, token);
    },

    async submitCardDeposit({ network, amount, pin, serial }, token) {
        return request('/deposit/card-submit', 'POST', { network, amount, pin, serial }, token);
    }
};
