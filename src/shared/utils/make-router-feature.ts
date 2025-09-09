export function makeRouterFeature(coordinates: [number, number][]): any {
  let routerFeature = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {},
        geometry: {
          type: "LineString",
          coordinates: coordinates,
        },
      },
    ],
  };
  return routerFeature;
}
