// این دو خط را به src/api/examApi.js اضافه کن (کنار getWallet و getWalletTransactions):

export const startPayment = (amount) => api.post('auth/payment/start/', { amount });
export const getPayment = (paymentId) => api.get(`auth/payment/${paymentId}/`);
