import { installHostServices } from './app/host-services';

installHostServices();

import('./bootstrap-angular').catch((err) => console.error(err));
