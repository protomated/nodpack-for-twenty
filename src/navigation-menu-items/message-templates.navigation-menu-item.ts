import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { TEMPLATES_NAVIGATION_ITEM_ID, TEMPLATE_OBJECT_ID } from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: TEMPLATES_NAVIGATION_ITEM_ID,
  position: 1,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: TEMPLATE_OBJECT_ID,
});
