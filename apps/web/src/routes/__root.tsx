import "@treeshake-bug/ui/globals.css";
import {
  HeadContent,
  Outlet,
  createRootRouteWithContext,
  useRouterState,
} from "@tanstack/react-router";

export const Route = createRootRouteWithContext()({
  component: RootComponent,
  head: () => ({
    meta: [
      {
        title: "Tree shake bug",
      },
      {
        name: "description",
        content: "test",
      },
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon.ico",
      },
    ],
  }),
});

function RootComponent() {
  const isFetching = useRouterState({
    select: (s) => s.isLoading,
  });

  return (
    <div>
      <HeadContent />
      <div className="grid grid-rows-[auto_1fr] h-svh">
        {isFetching ? <div>Loading...</div> : <Outlet />}
      </div>
    </div>
  );
}
