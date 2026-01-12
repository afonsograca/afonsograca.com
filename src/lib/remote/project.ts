import { copy as reactNativeQRCodeComposer, } from '$lib/copy/projects/reactNaviteQRCodeComposer.ts'

// FIXME: Until this issue is fixed: https://github.com/sveltejs/kit/issues/14398
// We will have to use a custom remote function to get the project.
export const project = (slug: string,) => {
  if (slug === 'react-native-qrcode-composer') {
    return reactNativeQRCodeComposer
  } else {
    return null
  }
}
