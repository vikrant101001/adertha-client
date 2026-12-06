// Every in-app path. Pages link with ROUTES.*; the router matches ROUTE_PATTERNS.*.

export const ROUTE_PATTERNS = {
  boras: '/boras',
  bora: '/boras/:boraId',
  boraSettings: '/boras/:boraId/settings',
}

export const ROUTES = {
  home: ROUTE_PATTERNS.boras,
  boras: ROUTE_PATTERNS.boras,
  bora: (id) => `/boras/${id}`,
  boraSettings: (id) => `/boras/${id}/settings`,
}
