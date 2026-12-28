export const SITE_URL = "https://yashsrivastava.co.in";
export const SITE_NAME = "Yash Srivastava";
export const CONTACT_EMAIL = "Yashsrivastava7008@gmail.com";
export const CONTACT_EMAIL_DISPLAY = "Yashsrivastava7008@gmail.com";
export const WHATSAPP_URL = "https://wa.me/917008777187";
export const PHONE_DISPLAY = "+91 7008777187";
export const LINKEDIN_URL = "https://www.linkedin.com/in/yashsrivastavaa035/";
export const INSTAGRAM_URL = "https://www.instagram.com/chitranga420/";
export const GM_STORE_URL = "https://gmimportsgroup.com.au/";
export const GM_TRADE_URL = "https://gmimportsgroup.com.au/pages/open-trade-account";
export const GM_CREDIT_URL = "https://gmimportsgroup.com.au/pages/credit-application";

export function canonicalUrl(pathname = "/") {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${clean.endsWith("/") ? clean : `${clean}/`}`;
}
