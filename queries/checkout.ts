import { apiRequest } from "~/helpers/api-client";

export const checkoutSession = async (
    priceId: string,
    mode: string,
    cancelUrl: string,
    quantity: number,
    classID: string,
    classType: string,
    barePrice?: number,
    productName?: string,
    currency?: string,
    couponCode?: string
) => {
    return apiRequest.post('/checkout/session/', {
        priceId: priceId,
        mode: mode,
        cancelUrl: cancelUrl,
        quantity: quantity,
        classId: classID,
        classType: classType,
        barePrice: barePrice,
        productName: productName,
        currency: currency,
        couponCode: couponCode
    });
};

export const checkoutSessionForPrep = async (data: any) => {
    return apiRequest.post('/checkout/session/prep-my-future/', data);
}

export const generateCoupon = async (discountPercent: number) => {
    return apiRequest.post('/coupons/generate/', {
        discountPercent: discountPercent
    });
};

export const getAdminCoupons = async () => {
    return apiRequest.get('/coupons/admin-list/');
};