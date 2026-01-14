import { copy as instantBooking, } from '$lib/copy/projects/instantBooking.ts'
import { copy as oneplusone, } from '$lib/copy/projects/oneplusone.ts'
import { copy as reactNativeQRCodeComposer, } from '$lib/copy/projects/reactNaviteQRCodeComposer.ts'
import { copy as swipePin, } from '$lib/copy/projects/swipePin.ts'
import { copy as unbabelSwift, } from '$lib/copy/projects/unbabelSwift.ts'

// FIXME: Until this issue is fixed: https://github.com/sveltejs/kit/issues/14398
// We will have to use a custom remote function to get the project.
export const project = (slug: string,) => {
  if (slug === 'react-native-qrcode-composer') {
    return reactNativeQRCodeComposer
  } else if (slug === 'oneplusone') {
    return oneplusone
  } else if (slug === 'instant-booking') {
    return instantBooking
  } else if (slug === 'swipe-based-pin-entry') {
    return swipePin
  } else if (slug === 'unbabel-swift') {
    return unbabelSwift
  } else {
    return null
  }
}
