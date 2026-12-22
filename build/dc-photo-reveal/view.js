/******/ (() => { // webpackBootstrap
/*!*************************************!*\
  !*** ./src/dc-photo-reveal/view.js ***!
  \*************************************/
/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

/* eslint-disable no-console */
console.log('Hello World! (from create-block-dc-photo-reveal block)');
/* eslint-enable no-console */

//About page hero effect
const clipper = document.querySelector('picture:nth-child(2)');
const clipped = document.querySelector('picture:first-child');

// Total scrollable height of the page
const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
window.addEventListener('scroll', () => {
  // 1. Calculate scroll percentage (0 to 1)
  const scrollFraction = window.scrollY / maxScroll;
  //   console.log(scrollFraction);

  // 2. Map the percentage to your target clip-path range (e.g., 100% down to 0%)
  const dynamicValue = 5 + scrollFraction * 100 * 2;
  // console.log(dynamicValue);

  const dynamicScaleValue = 1 + scrollFraction;
  console.log(dynamicScaleValue);

  // 3. Update only the targeted X-coordinate of the top-right and bottom-right corners
  if (clipper) {
    clipper.style.clipPath = `inset(0% 0% ${dynamicValue}% 0%)`;
    clipper.style.transform = `scale(${dynamicScaleValue})`;
    clipped.style.transform = `scale(${dynamicScaleValue})`;
  }
});
/******/ })()
;
//# sourceMappingURL=view.js.map