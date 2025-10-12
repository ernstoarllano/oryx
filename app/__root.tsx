import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createRootRoute, Outlet } from '@tanstack/react-router';

import { AppBreadcrumb } from '@/components/app/app-breadcrumb';
import { AppSidebar } from '@/components/app/app-sidebar';

import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/ui/sidebar';
import { Toaster } from '@/ui/sonner';

import { queryClient } from '@/lib/query-client';

export const Route = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="overflow-y-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-4">
            <SidebarTrigger className="-ml-1 text-sidebar-trigger-foreground bg-transparent hover:bg-transparent" />
            <AppBreadcrumb />
          </header>
          <div className="flex flex-1 flex-col gap-4 p-4">
            <Outlet />
          </div>
        </SidebarInset>
      </SidebarProvider>
      <ReactQueryDevtools initialIsOpen={false} />
      <Toaster />
    </QueryClientProvider>
  )
});
