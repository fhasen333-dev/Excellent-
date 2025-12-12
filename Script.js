// JS fragments taken from your input (kept as-is / reorganized)

// DOM Elements (from your fragments)
const popupOverlay = document.querySelector('.popup-overlay');
const closeButton = document.querySelector('.close-button');
const exitIntent = document.querySelector('.exit-intent');
const stayButton = document.querySelector('.stay-button');
const leaveButton = document.querySelector('.leave-button');

// Countdown Elements
const daysElement = document.querySelector('.countdown-number[data-unit="days"]');
const hoursElement = document.querySelector('.countdown-number[data-unit="hours"]');
const minutesElement = document.querySelector('.countdown-number[data-unit="minutes"]');
const secondsElement = document.querySelector('.countdown-number[data-unit="seconds"]');

// Progress Bar Elements
const progressFill = document.querySelector('.progress-fill');
const soldCount = document.querySelector('.sold-count');
const remainingCount = document.querySelector('.remaining-count');

// Campaign Settings (from your fragment)
const campaignEndDate = new Date();
campaignEndDate.setDate(campaignEndDate.getDate() + 3); // 3 days from now
const totalItems = 100;
const soldItems = 47;
const remainingItems = totalItems - soldItems;

// Initialize Campaign (fragment started but not finished in input)
function initCampaign() {
  // (left as-is because input provided start only)
}

// Scroller / animation fragment from your input
const scrollerOrgs = document.querySelectorAll(".organization-list");

// If a user hasn't opted in for reduced motion, then we add the animation
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

// make an array from the elements within `.org-images`
function addAnimation() {
  scrollerOrgs.forEach((scroller) => {
    // add data-animated="true" to every scroller (there will only be one scroller in this page, but ill just keep the name of the scroller this way lol)
    scroller.setAttribute("data-animated", true);

    const scrollInner = document.querySelector(".org-images");

    //creates an array from the elements of ".org-images"
    const scrollContent = Array.from(scrollInner.children);

    scrollContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      scrollInner.appendChild(duplicatedItem);
    });
  });
}

// Vue / Apicart initialization fragment (from your input)
try {
  if (typeof Vue !== 'undefined' && document.getElementById('app')) {
    new Vue({
      el: '#app',
      components: {
        ApicartProductDetail
      }
    });
  }
} catch (e) {
  // keep as-is (fragment had this)
}