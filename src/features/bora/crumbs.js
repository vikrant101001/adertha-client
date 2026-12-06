import { APP_NAME } from '../../constants/app.js'
import { ROUTES } from '../../constants/routes.js'

/** Adertha › Boras › <bora> › …extra. Every crumb but the last links back. */
export function boraCrumbs(bora, ...extra) {
  return [
    { label: APP_NAME, to: ROUTES.home, brand: true },
    { label: 'Boras', to: ROUTES.boras },
    ...(bora ? [{ label: bora.name, to: ROUTES.bora(bora.id) }] : []),
    ...extra,
  ]
}
