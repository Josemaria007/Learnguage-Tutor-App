import axios from 'axios';
import { BASE_URL } from "~/helpers/api-client";

export const NG = 'NG';
export const US = 'US';
export const CA = 'CA';
export const UK = 'UK';

export async function getCountryCodeFromIPAddress() {
    try {
        const ipResponse = await axios.get('https://api.ipify.org?format=json');
        const ip_address = ipResponse.data.ip;

        const countryResponse = await axios.get(`${BASE_URL}/g-ip/${ip_address}`);

        return countryResponse.data.countryCode;
    } catch (error) {
        // console.error('Error fetching IP or country code:', error);
        return US;
    }
}

export async function getIPAddress() {
    try {
        const ipResponse = await axios.get('https://api.ipify.org?format=json');

        return ipResponse.data.ip;
    } catch (error) {
        console.error(error);
        return '';
    }
}