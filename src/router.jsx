import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

import App from "./App";
import SplitShell from "./components/layout/SplitShell";
import { routerRef } from "./routerRef";
import AuthPage from "./views/AuthPage";
import ChallengeMode from "./views/ChallengeMode";
import ChatUI from "./views/ChatUI";
import Dashboard from "./views/Dashboard";
import EditorLayout from "./views/EditorLayout";
import GeneratingScreen from "./views/GeneratingScreen";
import HomePage from "./views/HomePage";
import LearningMode from "./views/LearningMode";

const rootRoute = createRootRoute({ component: App });

// Full-screen routes — no sidebar
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/auth",
  component: AuthPage,
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});
const learningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/learning",
  component: LearningMode,
});
const challengeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/challenge",
  component: ChallengeMode,
});

// Layout route — wraps builder views with the chat sidebar
const splitRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "split",
  component: SplitShell,
});
const chatRoute = createRoute({
  getParentRoute: () => splitRoute,
  path: "/chat",
  component: ChatUI,
});
const generatingRoute = createRoute({
  getParentRoute: () => splitRoute,
  path: "/generating",
  component: GeneratingScreen,
});
const editorRoute = createRoute({
  getParentRoute: () => splitRoute,
  path: "/editor",
  component: EditorLayout,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  authRoute,
  dashboardRoute,
  learningRoute,
  challengeRoute,
  splitRoute.addChildren([chatRoute, generatingRoute, editorRoute]),
]);

export const router = createRouter({ routeTree });
routerRef.current = router;
