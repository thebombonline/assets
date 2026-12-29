# TheBomb® footer badge

Use one visible, client-approved credit. Put this script in the layout once and
place the element in the footer. The ordinary link is available in the original
HTML and still works if JavaScript or the CDN is blocked. It replaces the
separate copyright credit.

```html
<script src="https://cdn.jsdelivr.net/gh/thebombonline/assets@main/badge.js" defer></script>
<thebomb-badge theme="dark" location="Made in BC">
  <a href="https://thebomb.ca/" rel="noopener">Website by TheBomb®</a>
</thebomb-badge>
```

The script enhances the credit in Shadow DOM. Existing empty elements also work.
The logo is inline. No extra image host, analytics pixel or client-site storage
is needed. If your site restricts scripts, allow the jsDelivr script in its CSP.
In Astro add `is:inline` to the external script.

## Options

- `theme="light|dark"` selects the surface. Light is the default.
- `location` sets the desktop tagline. The default is “Made in BC”.
- `compact` hides the tagline. `block` fills the footer column.
- `size="xs|sm|md|lg"` overrides automatic sizing.
- `accent` sets the focus outline and arrow colour. The host accepts
  `--tb-accent`, `--tb-bg`, `--tb-bg-hover`, `--tb-border`,
  `--tb-border-hover` and `--tb-fg`.
- `href` overrides the destination. For a published case study, use its real
  URL in the fallback link. The script uses that link when no override is set.
- Ordinary editorial credits are standard followed links. Preserve the site
  owner's choice of `nofollow`, `sponsored` or `ugc` on the anchor. Paid
  placements should use `sponsored`. Empty elements accept `rel` directly.
- `utm="off"` disables automatic campaign tags. Otherwise the destination
  receives the referring hostname as `utm_source`, `footer-badge` as
  `utm_medium` and `credit-badge` as `utm_campaign`. Existing values win.

## Releases

Open a pull request against protected `main`. Check the fallback, keyboard focus,
light and dark themes, small screens, and the final link before merging. Both
`@main/badge.js` and jsDelivr's generated `@main/badge.min.js` follow merged
changes as caches refresh. A fixed integrity hash is incompatible with this
automatic channel. Roll back by reverting the change through a pull request.

## License

Proprietary © TheBomb. All rights reserved.
