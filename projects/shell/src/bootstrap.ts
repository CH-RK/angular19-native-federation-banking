import { initFederation } from '@angular-architects/native-federation';

initFederation('federation.manifest.json')
  .catch((err) => console.error('Native Federation initialization failed', err))
  .then(() => import('./main.bootstrap'));
