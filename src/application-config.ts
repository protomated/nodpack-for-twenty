import { defineApplication } from 'twenty-sdk/define';

import {
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// The marketplace About tab is built from README.md, so it is not set here. Gallery images are left out until there
// are real screenshots of the installed app (8:5, for example 1600x1000).
export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  logo: 'public/logo.png',
  author: 'Protomated',
  category: 'Sales',
  websiteUrl: 'https://nodpack.com',
  termsUrl: 'https://nodpack.com/terms',
  emailSupport: 'support@nodpack.com',
  issueReportUrl: 'https://github.com/protomated/nodpack-for-twenty/issues',
});
