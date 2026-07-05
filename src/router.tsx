import {
  createRootRoute,
  createRoute,
  createRouter,
  createHashHistory,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Home } from "./routes/Home";
import { LaCasa } from "./routes/LaCasa";
import { Habitaciones } from "./routes/Habitaciones";
import { ElPueblo } from "./routes/ElPueblo";
import { Opiniones } from "./routes/Opiniones";
import { Reservar } from "./routes/Reservar";

function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-28 text-center sm:px-8">
      <p className="meta-label text-primary">Error 404</p>
      <h1 className="mt-5 text-[clamp(2rem,5vw,3.5rem)]">
        Este callejón no baja a la plaza.
      </h1>
      <Link
        to="/"
        className="meta-label mt-8 inline-block border-b-2 border-primary pb-1 transition-colors hover:text-primary"
      >
        Volver a la portada
      </Link>
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFound,
});

const routes = [
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: Home }),
  createRoute({ getParentRoute: () => rootRoute, path: "/la-casa", component: LaCasa }),
  createRoute({ getParentRoute: () => rootRoute, path: "/habitaciones", component: Habitaciones }),
  createRoute({ getParentRoute: () => rootRoute, path: "/el-pueblo", component: ElPueblo }),
  createRoute({ getParentRoute: () => rootRoute, path: "/opiniones", component: Opiniones }),
  createRoute({ getParentRoute: () => rootRoute, path: "/reservar", component: Reservar }),
];

const routeTree = rootRoute.addChildren(routes);

export const router = createRouter({
  routeTree,
  history: createHashHistory(),
  defaultPreload: "intent",
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
