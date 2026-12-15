import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { CALLS_NAVIGATION_ITEM_ID, CALL_OBJECT_ID } from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: CALLS_NAVIGATION_ITEM_ID,
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: CALL_OBJECT_ID,
});
