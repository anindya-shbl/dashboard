import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

// "deployUrl": "https://stage.sastasundar.com/ngdashboard/v_26.9.14_2/",


platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
