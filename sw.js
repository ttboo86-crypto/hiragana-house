// ひらがなハウス offline support (service worker). See hiragana/PWA-BUILD.md.
// build.ps1 stamps the build version into the cache name and writes the precache list (page,
// manifest, icons, fonts.css, the font files the app's text needs, voice.json and all voice bundles).
// Never touches localStorage / IndexedDB: the child's records live there, not in this cache.
const PREFIX = 'hiragana-house-';
const CACHE = PREFIX + '20261210064318';
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './voice.json',
  './voice-0.4cee9278.mp3',
  './voice-1.2629b165.mp3',
  './voice-2.ca08f36a.mp3',
  './voice-3.029d9ee6.mp3',
  './voice-4.d380270e.mp3',
  './voice-5.57acfe3f.mp3',
  './voice-6.0a724560.mp3',
  './voice-7.1de59f5d.mp3',
  './voice-8.a46dbe34.mp3',
  './voice-9.687a7ee0.mp3',
  './voice-10.271d97f2.mp3',
  './fonts/fonts.css',
  './fonts/fredoka-X7n64b87HvSqjb_WIi2yDCRwoQ_k7367_DWu89U.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.3.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.54.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.56.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.60.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.61.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.66.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.67.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.71.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.75.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.76.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.77.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.78.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.79.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.80.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.81.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.82.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.84.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.85.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.86.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.87.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.88.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.89.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.91.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.92.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.93.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.94.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.95.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.96.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.97.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.98.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.99.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.100.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.101.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.102.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.103.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.104.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.105.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.106.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.107.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.108.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.109.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.110.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.111.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.112.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.113.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.114.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.115.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.116.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.117.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.118.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF8OpG_bEg9BQg0jk5IC-EIRaB2yYJkvAGA.119.woff2',
  './fonts/kleeone-LDI2apCLNRc6A8oT4pbYF_Oreec.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.3.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.54.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.56.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.60.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.61.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.66.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.67.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.71.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.75.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.76.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.77.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.78.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.79.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.80.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.81.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.82.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.84.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.85.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.86.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.87.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.88.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.89.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.91.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.92.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.93.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.94.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.95.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.96.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.97.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.98.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.99.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.100.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.101.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.102.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.103.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.104.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.105.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.106.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.107.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.108.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.109.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.110.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.111.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.112.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.113.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.114.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.115.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.116.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.117.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.118.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtCOfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.119.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cGWtyO5Cb.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.3.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.54.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.56.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.60.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.61.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.66.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.67.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.71.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.75.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.76.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.77.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.78.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.79.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.80.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.81.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.82.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.84.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.85.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.86.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.87.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.88.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.89.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.91.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.92.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.93.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.94.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.95.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.96.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.97.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.98.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.99.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.100.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.101.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.102.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.103.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.104.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.105.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.106.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.107.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.108.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.109.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.110.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.111.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.112.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.113.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.114.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.115.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.116.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.117.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.118.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.119.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-cUW1yO5Cb.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.3.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.54.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.56.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.60.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.61.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.66.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.67.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.71.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.75.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.76.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.77.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.78.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.79.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.80.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.81.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.82.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.84.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.85.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.86.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.87.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.88.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.89.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.91.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.92.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.93.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.94.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.95.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.96.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.97.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.98.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.99.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.100.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.101.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.102.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.103.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.104.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.105.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.106.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.107.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.108.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.109.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.110.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.111.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.112.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.113.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.114.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.115.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.116.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.117.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.118.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9COfKK_7mX3yPCWUgO7n9RJZk8vDuG3WM.119.woff2',
  './fonts/zenmarugothic-o-0XIpIxzW5b-RxT-6A8jWAtCp-caW9yO5Cb.woff2'
];

self.addEventListener('install', e => {
  // cache: 'reload' skips the HTTP cache, so a stale index.html from the server's cache is never stored.
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Only this app's own files (same origin and inside the service worker's folder).
  if (url.origin !== location.origin || !req.url.startsWith(self.registration.scope)) return;
  // Range requests (an <audio> reading a file directly) go straight to the network: the app fetches
  // whole voice bundles itself, so this path is not used today (PWA-SPEC.md 3.4).
  if (req.headers.has('range')) return;

  if (req.mode === 'navigate') {
    // The page: answer with the cached index.html, refresh it in the background.
    e.respondWith(caches.open(CACHE).then(async cache => {
      const hit = await cache.match('./index.html');
      const net = fetch(new Request('./index.html', { cache: 'no-cache' })).then(res => {
        if (res && res.ok && res.type === 'basic') cache.put('./index.html', res.clone());
        return res;
      });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net.catch(() => Response.error());
    }));
    return;
  }

  // Everything else: cache first; on a miss fetch it and keep successful answers (fonts used later land here).
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    } catch (err) {
      return Response.error();
    }
  }));
});
