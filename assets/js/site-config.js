/**
 * DASHPixels site configuration — the ONE place to set contact details and download links.
 *
 * Every page reads these values. While a value is empty:
 *   - phone / email / address show "To be confirmed" (or are hidden where a link would be useless)
 *   - chatUrl hides the live-chat option
 *   - a download link turns that product's buttons into "Request download" (opens the contact form)
 *   - the contact form explains that online submission is not connected yet
 *
 * Fill a value in, save, redeploy — no other file needs to change.
 */
window.DASHPIXELS_CONFIG = {
  phone: "",          // display format, e.g. "+91 00000 00000"
  phoneHref: "",      // dialable format for tel: links, e.g. "+910000000000" (defaults to digits of phone)
  email: "",          // e.g. "support@your-domain.com" — also enables the contact form (opens the visitor's email app)
  address: "",        // e.g. "Street, City, State, PIN, Country"
  chatUrl: "",        // link to a live-chat page or widget, if you have one

  downloads: {
    smartPcCleaner: "",     // direct installer URL for Smart PC Cleaner
    driverUpdaterPro: "",   // direct installer URL for Driver Updater Pro (home page card)
    smartPrinterSetup: "",  // direct installer URL for Smart Printer Setup
    scanner: ""             // direct installer URL for the scanner software (Print Logo page)
  }
};
