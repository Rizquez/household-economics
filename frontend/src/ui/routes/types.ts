import type { ComponentType } from "react";

export type RouteDefinition = {
  path: string;
  component: ComponentType;
  title: string;
  authRequired: boolean;
};
