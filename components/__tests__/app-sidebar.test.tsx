import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SidebarProvider } from '@/ui/sidebar';
import { AppSidebar } from '../app/app-sidebar';

vi.mock('@/hooks/use-mobile', () => ({
  useIsMobile: () => false
}));

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router');
  return {
    ...actual,
    Link: ({ children, to, ...props }: any) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
    useLocation: () => ({
      pathname: '/'
    })
  };
});

describe('AppSidebar', () => {
  it('should render the sidebar with MC logo', () => {
    render(
      <SidebarProvider>
        <AppSidebar />
      </SidebarProvider>
    );

    expect(screen.getByAltText('MC')).toBeInTheDocument();
  });

  it('should render navigation links', () => {
    render(
      <SidebarProvider>
        <AppSidebar />
      </SidebarProvider>
    );

    expect(screen.getByRole('link', { name: /Dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Users/i })).toBeInTheDocument();
  });

  it('should have correct href attributes for navigation links', () => {
    render(
      <SidebarProvider>
        <AppSidebar />
      </SidebarProvider>
    );

    const dashboardLink = screen.getByRole('link', { name: /Dashboard/i });
    const usersLink = screen.getByRole('link', { name: /Users/i });

    expect(dashboardLink).toHaveAttribute('href', '/');
    expect(usersLink).toHaveAttribute('href', '/users');
  });

  it('should render with correct sidebar data attributes', () => {
    render(
      <SidebarProvider>
        <AppSidebar />
      </SidebarProvider>
    );

    const sidebar = document.querySelector('[data-sidebar="sidebar"]');
    expect(sidebar).toBeInTheDocument();
  });

  it('should have the correct CSS classes for styling', () => {
    render(
      <SidebarProvider>
        <AppSidebar />
      </SidebarProvider>
    );

    const sidebar = document.querySelector('[data-sidebar="sidebar"]');
    expect(sidebar).toHaveClass('sidebar-gradient');
  });
});
