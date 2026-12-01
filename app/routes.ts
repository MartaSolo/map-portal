import {
  type RouteConfig,
  index,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  ...prefix("openlayers", [
    index("routes/openlayers/index.tsx"),
    route("poland", "routes/openlayers/poland.tsx"),
  ]),
] satisfies RouteConfig;
