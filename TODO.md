# TODO: Fix Banner Carousel Layout and Animation

## Task: Fix banner carousel issues - layout, height, and animation

### Steps:
- [ ] 1. Add getBannerHeight() function for responsive heights (Desktop: 220px, Tablet: 200px, Mobile: 170px)
- [ ] 2. Update bannerSection style with proper positioning
- [ ] 3. Update bannerContainer style with fixed height and overflow hidden
- [ ] 4. Fix motion.div to use position: absolute and key={banner.id}
- [ ] 5. Update bannerCard style to use position: absolute
- [ ] 6. Update bannerDots styling to be positioned correctly

## Requirements:
- Banner container: position: relative, fixed height, overflow: hidden
- Each banner: position: absolute, top: 0, left: 0, width: 100%, height: 100%
- Only one banner visible at a time
- No content shifting when banner changes
- Desktop height: 220px, Tablet height: 200px, Mobile height: 170px
- Keep rounded corners (24px desktop, 16px mobile)
- Keep subtle shadow
