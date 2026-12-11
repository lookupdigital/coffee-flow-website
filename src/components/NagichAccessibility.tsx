/**
 * Nagich BeClick (נגיש בקליק / EqualWeb) accessibility component for coffee-flow.com — licensed by Diplomat
 * for the full accessibility project (Dec 2026). The script below is the vendor's code exactly as supplied in
 * "coffee-flow.com-HE-accessibility-code.txt" (support@nagich.co.il). Do not edit it: the site key and the
 * integrity hash must match their CDN. To change the button's position or look, use their documentation:
 * https://login.equalweb.com/custom-button
 *
 * Vendor instructions: install on every page of the site, at the end of <body>. It is rendered last in the
 * public site layout and in the 404 page. "Menulang" switches the menu to English on pages inside the
 * `.locale-en` wrapper (src/app/(site)/en/layout.tsx).
 *
 * Allowed by the public Content-Security-Policy in src/lookup/security/csp.ts (NAGICH_ORIGINS).
 */

// <!-- Accessibility Code for "coffee-flow.com" -->
const NAGICH_ACCESSIBILITY_CODE = `
/*
Want to customize your button? visit our documentation page:
https://login.equalweb.com/custom-button
*/
window.interdeal = {
    get sitekey (){ return "1a1adfb023a2c9f0e2ecf04815dbde7f"} ,
    get domains(){
        return {
            "js": "https://cdn.nagich.co.il/",
            "acc": "https://access.nagich.co.il/"
        }
    },
    "Position": "left",
    "Menulang": document.querySelector('.locale-en') == null ? 'he':'en',
    "draggable": true,
    "btnStyle": {
        "vPosition": [
            "50%",
            "50%"
        ],
        "margin": [
            "0",
            "0"
        ],
        "scale": [
            "0.5",
            "0.5"
        ],
        "color": {
            "main": "#ab5e17",
            "second": "#ffffff"
        },
        "icon": {
            "outline": true,
            "outlineColor": "#ffffff",
            "type":  11 ,
            "shape": "circle"
        }
    },

};

(function(doc, head, body){
    var coreCall             = doc.createElement('script');
    coreCall.src             = interdeal.domains.js + 'core/5.3.1/accessibility.js';
    coreCall.defer           = true;
    coreCall.integrity       = 'sha512-3qLj5jbjMQnXk+FqEdVJjUnjJBGuBTRVOwaiT0ms6mQKQcrz4nulBxl2Hsr0/PpvEqdyJsMsU1NB+Mtfzw8hxA==';
    coreCall.crossOrigin     = 'anonymous';
    coreCall.setAttribute('data-cfasync', true );
    body? body.appendChild(coreCall) : head.appendChild(coreCall);
})(document, document.head, document.body);
`;

export default function NagichAccessibility() {
  return <script id="nagich-accessibility" dangerouslySetInnerHTML={{ __html: NAGICH_ACCESSIBILITY_CODE }} />;
}
