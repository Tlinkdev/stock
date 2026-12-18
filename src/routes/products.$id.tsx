import { Outlet, createFileRoute } from "@tanstack/react-router";
import { PageLoading } from "@/components/layout/PageLoading";

export const Route = createFileRoute("/products/$id")({
  pendingComponent: PageLoading,
  component: () => <Outlet />,
});