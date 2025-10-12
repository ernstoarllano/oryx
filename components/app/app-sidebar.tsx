import { Link, useLocation } from '@tanstack/react-router';
import { Home, List, Users } from 'lucide-react';

import { SidebarUserMenu } from '@/components/sidebar/sidebar-user-menu';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from '@/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/ui/tooltip';

// Menu items for navigation
const items = [
  {
    title: 'Dashboard',
    url: '/',
    icon: Home
  },
  {
    title: 'Users',
    url: '/users',
    icon: Users
  },
  {
    title: 'Todos',
    url: '/todos',
    icon: List
  }
];

export function AppSidebar() {
  const location = useLocation();
  const { state } = useSidebar();

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="sidebar-gradient">
      <SidebarHeader className="py-0">
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 px-2 group-data-[collapsible=icon]:p-0">
          <img
            src="https://www.montecarlodata.com/wp-content/themes/monte-carlo-2025/public/build/assets/mc-logo-footer-Dr03nARm.svg"
            alt="MC"
            className="w-15 aspect-square object-contain group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:h-8"
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    {state === 'collapsed' ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <SidebarMenuButton asChild isActive={isActive}>
                            <Link to={item.url}>
                              <item.icon />
                              <span>{item.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>{item.title}</p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link to={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 w-full">
          <SidebarUserMenu />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
