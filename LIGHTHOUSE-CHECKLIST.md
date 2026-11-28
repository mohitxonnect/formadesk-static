# Lighthouse and release checklist

Run Lighthouse in Chrome DevTools at mobile and desktop sizes before publishing a production deployment.

## Performance

- [ ] Aim for 90+ Performance on mobile and desktop.
- [ ] Keep the hero image compressed and correctly sized for its rendered dimensions.
- [ ] Verify the hero image loads eagerly and below-the-fold media stays lazy.
- [ ] Check that no unused framework, polyfill, or third-party JavaScript is shipped.
- [ ] Test with a throttled mobile connection and confirm layout remains usable while fonts load.

## Accessibility

- [ ] Aim for 95+ Accessibility.
- [ ] Verify keyboard-only navigation, visible focus, skip link, mobile menu, swatches, size controls, and FAQ buttons.
- [ ] Check accessible names, form errors, confirmation announcement, and color contrast.
- [ ] Test the page with `prefers-reduced-motion` enabled.
- [ ] Confirm headings, landmarks, labels, and table headers follow a logical reading order.

## Best practices and SEO

- [ ] Aim for 95+ Best Practices and SEO.
- [ ] Confirm the title, description, Open Graph tags, favicon, and canonical production URL.
- [ ] Replace the `.example` contact address and fictional launch details before a real release.
- [ ] Verify all image requests, browser-console output, and links on the deployed domain.
- [ ] Recheck the page at 320px, 375px, 768px, and 1440px with no horizontal page overflow.

## Before accepting real reservations

- [ ] Connect the form to an approved email or reservation service.
- [ ] Add server-side validation, consent/privacy copy, and a retention policy.
- [ ] Update the confirmation so it accurately describes what happens to submitted addresses.
