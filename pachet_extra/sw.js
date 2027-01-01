// Versiunile vechi ale site-ului păstrau fișierele în browser și amestecau pagina nouă cu programul vechi.
// Fișierul acesta doar șterge ce au păstrat ele și se dezinstalează singur. Nu îl scoate de pe server.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('demolat-'))await caches.delete(k);await self.registration.unregister()})()));
