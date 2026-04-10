export function getReferralFromURL(paramName: string = "ref"): string | null {
    const params = new URLSearchParams(window.location.search);
    const code = params.get(paramName);
    return code ? code.trim() : null;
}


// Write referral code
export function setReferralCode(code: string): void {
    localStorage.setItem("referralCode", code);
}

// Get referral code
export function getReferralCode(): string | null {
    return localStorage.getItem("referralCode");
}

// Delete referral code
export function deleteReferralCode(): void {
    localStorage.removeItem("referralCode");
}

// Using cookies
// Set cookie
function setReferralCodeCookie(code: string, days = 30): void {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `referralCode=${code}; expires=${date.toUTCString()}; path=/`;
}

// Get cookie
function getReferralCodeCookie(): string | null {
    const name = "referralCode=";
    const cookies = document.cookie.split("; ");
    for (let c of cookies) {
        if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
    }
    return null;
}

// Delete cookie
function deleteReferralCodeCookie(): void {
    document.cookie = "referralCode=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// Example usage:
// setReferralCodeCookie("XYZ999", 7); // save for 7 days
// console.log(getReferralCodeCookie()); // "XYZ999"
// deleteReferralCodeCookie(); // remove