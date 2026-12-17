
// Track Telegram subscribe intent with basic bot filtering
document.addEventListener("DOMContentLoaded", function () {

  const buttons = document.querySelectorAll('[data-subscribe]');

  if (!buttons.length) return;

  buttons.forEach((button) => {

    button.addEventListener('click', function (e) {

      // Allow only trusted browser-generated clicks
      if (!e.isTrusted) {
        e.preventDefault();
        return;
      }

      // Prevent duplicate tracking in the same browser
      if (localStorage.getItem('telegram_subscribed') === 'true') {
        return;
      }

      // Save tracking status
      localStorage.setItem('telegram_subscribed', 'true');

      // Generate unique event ID
      const eventId = 'tg_sub_' + Date.now();

      // Fire Facebook Pixel event
      if (typeof window.fbq === 'function') {
         window.fbq('track', 'Subscribe');
      }

    });

  });

});
