import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import LegalPage from "../pages/legal/page";
import BlogIndex from "../pages/blog/page";
import BlogPostPage from "../pages/blog/post/page";
import MaintenancePage from "../pages/maintenance/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/blog",
    element: <BlogIndex />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPostPage />,
  },
  {
    path: "/hvac-maintenance-new-jersey",
    element: <MaintenancePage />,
  },
  {
    path: "/privacy-policy",
    element: <LegalPage kind="privacy" />,
  },
  {
    path: "/terms-of-service",
    element: <LegalPage kind="terms" />,
  },
  {
    path: "/cookie-policy",
    element: <LegalPage kind="cookies" />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;