// TheBomb® footer credit. Keep this dependency-free: @main runs on customer sites.
(() => {
  if (customElements.get('thebomb-badge')) return;

  const template = document.createElement('template');
  template.innerHTML = `
    <style>
      :host {
        display: inline-block;
        box-sizing: border-box;
        max-width: 100%;
        --tb-bg: #f8fafc;
        --tb-bg-hover: #f1f5f9;
        --tb-border: #e2e8f0;
        --tb-border-hover: #cbd5e1;
        --tb-fg: #475569;
        --tb-accent: #1d4ed8;
        --tb-font-size: clamp(11px, 1vw, 12px);
        --tb-padding-y: .5rem;
        --tb-padding-x: .875rem;
        --tb-logo-size: 1rem;
        --tb-arrow-size: .8rem;
        --tb-gap: .45rem;
      }
      :host([theme="dark"]) {
        --tb-bg: #0f172a;
        --tb-bg-hover: #1e293b;
        --tb-border: #334155;
        --tb-border-hover: #475569;
        --tb-fg: #cbd5e1;
        --tb-accent: #93c5fd;
      }
      :host([size="xs"]) { --tb-font-size: 10px; --tb-padding-y: .35rem; --tb-padding-x: .6rem; --tb-logo-size: .8rem; }
      :host([size="sm"]) { --tb-font-size: 11px; --tb-padding-y: .45rem; --tb-logo-size: .9rem; }
      :host([size="md"]) { --tb-font-size: 12px; --tb-padding-y: .55rem; --tb-padding-x: 1rem; }
      :host([size="lg"]) { --tb-font-size: 13px; --tb-padding-y: .65rem; --tb-padding-x: 1.15rem; --tb-logo-size: 1.125rem; }
      .badge {
        display: inline-flex;
        box-sizing: border-box;
        max-width: 100%;
        align-items: center;
        justify-content: center;
        gap: var(--tb-gap);
        padding: var(--tb-padding-y) var(--tb-padding-x);
        border: 1px solid var(--tb-border);
        border-radius: 999px;
        background: var(--tb-bg);
        color: var(--tb-fg);
        font: 500 var(--tb-font-size)/1.3 system-ui, sans-serif;
        text-decoration: none;
        white-space: nowrap;
      }
      :host([block]) { display: block; }
      :host([block]) .badge { display: flex; }
      .badge:is(:hover, :focus-visible) {
        background: var(--tb-bg-hover);
        border-color: var(--tb-border-hover);
      }
      .badge:focus-visible { outline: 3px solid var(--tb-accent); outline-offset: 2px; }
      .logo { width: var(--tb-logo-size); height: var(--tb-logo-size); flex: none; }
      .label { min-width: 0; white-space: normal; text-align: center; overflow-wrap: anywhere; }
      .location { flex-shrink: 1000; overflow: hidden; text-overflow: ellipsis; }
      .arrow { width: var(--tb-arrow-size); height: var(--tb-arrow-size); flex: none; }
      .badge:is(:hover, :focus-visible) .arrow { color: var(--tb-accent); }
      @media (prefers-reduced-motion: no-preference) {
        .arrow { transition: transform 180ms ease; }
        .badge:is(:hover, :focus-visible) .arrow { transform: translateX(2px); }
      }
      :host([compact]) .location { display: none; }
      @media (max-width: 639px) { .location { display: none; } }
    </style>
    <a class="badge" part="badge" target="_blank" rel="noopener noreferrer">
      <svg class="logo" viewBox="0 0 200 200" aria-hidden="true">
        <rect width="200" height="200" rx="40" fill="#8422dd"/>
        <g transform="translate(-326 17)" fill="white">
          <path d="M409.11,33.48c-.65-2.36-3.08-3.75-5.44-3.1s-3.75,3.08-3.1,5.44l3.32,12.08.97,3.54-7.81,2.14c-4.72,1.29-7.49,6.17-6.19,10.89l1.66,6.04c.13.48.32.92.52,1.35-5.04,4.06-9.43,9.07-12.82,15.02-14.49,25.47-5.56,57.98,19.91,72.47,25.47,14.49,57.98,5.56,72.47-19.91,14.49-25.47,5.56-57.98-19.91-72.47-5.95-3.39-12.29-5.45-18.69-6.36-.05-.48-.11-.95-.24-1.43l-1.66-6.04c-1.29-4.72-6.17-7.49-10.89-6.19l-7.81,2.14-.97-3.54-3.32-12.08h0ZM403.31,100.02c-7.25,12.73-2.78,28.99,9.95,36.24,2.13,1.21,2.87,3.91,1.66,6.04s-3.91,2.87-6.04,1.66c-16.98-9.66-22.93-31.33-13.27-48.31,1.21-2.13,3.91-2.87,6.04-1.66s2.87,3.91,1.66,6.04Z"/>
          <path stroke="white" stroke-width="9" stroke-linecap="round" d="M399 17l-3-12m-6 19-9-5m5 21-7 2m35-23 5-9m4 20 7-2"/>
        </g>
      </svg>
      <span class="label">Website by <strong>TheBomb®</strong></span>
      <span class="location"></span>
      <svg class="arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 10h14m-6-6 6 6-6 6"/>
      </svg>
    </a>
  `;

  class TheBombBadge extends HTMLElement {
    static get observedAttributes() { return ['location', 'accent', 'href', 'utm', 'rel']; }

    constructor() {
      super();
      this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true));
      this.fallbackObserver = new MutationObserver(() => this.render());
    }

    connectedCallback() {
      // A synchronously registered element can connect before the parser reaches its link.
      this.fallbackObserver.observe(this, { childList: true, subtree: true, attributeFilter: ['href', 'rel'] });
      this.render();
    }

    disconnectedCallback() { this.fallbackObserver.disconnect(); }

    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }

    render() {
      const link = this.shadowRoot.querySelector('a');
      const fallback = this.querySelector('a[href]');
      const url = new URL('https://thebomb.ca/');
      const href = this.getAttribute('href') || fallback?.href;
      if (href) {
        try {
          const destination = new URL(href, document.baseURI);
          if (['https:', 'http:'].includes(destination.protocol)) url.href = destination.href;
        } catch { /* Keep the homepage for an invalid site-provided URL. */ }
      }
      if (this.getAttribute('utm') !== 'off') {
        const params = url.searchParams;
        if (!params.has('utm_source')) params.set('utm_source', window.location.hostname);
        if (!params.has('utm_medium')) params.set('utm_medium', 'footer-badge');
        if (!params.has('utm_campaign')) params.set('utm_campaign', 'credit-badge');
      }
      link.href = url.href;
      link.rel = 'noopener noreferrer';
      const qualifications = [fallback?.rel, this.getAttribute('rel')].join(' ').toLowerCase().split(/\s+/);
      for (const token of ['nofollow', 'sponsored', 'ugc']) {
        if (qualifications.includes(token)) link.relList.add(token);
      }
      link.style.setProperty('--tb-accent', this.getAttribute('accent') || '');
      this.shadowRoot.querySelector('.location').textContent = '· ' + (this.getAttribute('location') || 'Made in BC');
    }
  }

  customElements.define('thebomb-badge', TheBombBadge);
})();
