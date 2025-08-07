/* eslint-disable no-restricted-globals */
/* global workbox */
import { clientsClaim } from 'workbox-core';
import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { NetworkFirst, CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';

clientsClaim();

// Precache app shell
precacheAndRoute(self.__WB_MANIFEST);

// Static Assets - Cache First
registerRoute(
  ({ request }) => request.destination === 'style' || request.destination === 'script',
  new CacheFirst()
);

// API - Network First
registerRoute(
  ({ url }) => url.pathname.startsWith('/api'),
  new NetworkFirst()
);

// Images - StaleWhileRevalidate
registerRoute(
  ({ request }) => request.destination === 'image',
  new StaleWhileRevalidate()
);
