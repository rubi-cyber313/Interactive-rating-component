# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating


### Links

- Solution URL: [GitHub Repository](https://github.com/rubi-cyber313/interactive-rating-component)
- Live Site URL: [Live Demo](https://rubi-cyber313.github.io/Interactive-rating-component/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Responsive design (Mobile & Desktop views)
- Vanilla JavaScript

### What I learned

In this challenge, I practiced handling form submissions with JavaScript and switching cleanly between two UI states (the rating card and the thank-you card). I used `event.preventDefault()` to stop the page from reloading, checked for the selected radio input, dynamically updated the text content, and managed focus for better accessibility.

Here is the core JavaScript logic I used:

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const checkedRating = form.querySelector('input[name="rating"]:checked');
  if (!checkedRating) return;

  selectedRating.textContent = checkedRating.value;
  ratingState.hidden = true;
  thankYouState.hidden = false;
  thankYouState.focus();
});
```

### Continued development

In future projects, I want to continue improving:

- Form validation and displaying clear inline error messages when no option is selected
- Accessibility practices such as focus management and ARIA attributes
- Writing clean, modular JavaScript for interactive UI components

### Useful resources

- [MDN Web Docs - Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault) - Helped me handle form submissions without refreshing the page.
- [MDN Web Docs - Document.querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) - Useful for finding the currently checked radio input.

## Author

- Frontend Mentor - [@rubi-cyber313](https://www.frontendmentor.io/profile/rubi-cyber313)
- GitHub - [@rubi-cyber313](https://github.com/rubi-cyber313)
