import { Link, useLocation } from '@tanstack/react-router';
import React from 'react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/ui/breadcrumb';

export function AppBreadcrumb() {
  const location = useLocation();
  const pathname = location.pathname;

  // Build breadcrumb items from current path
  const segments = pathname.split('/').filter(Boolean);

  const breadcrumbItems = [
    {
      href: '/',
      label: 'Dashboard',
      isCurrentPage: pathname === '/'
    }
  ];

  // Add additional segments
  let currentPath = '';
  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const isLast = index === segments.length - 1;

    breadcrumbItems.push({
      href: currentPath,
      label: generateLabelFromPath(currentPath),
      isCurrentPage: isLast
    });
  });

  function generateLabelFromPath(path: string): string {
    const segments = path.split('/').filter(Boolean);
    const lastSegment = segments[segments.length - 1] || 'Dashboard';
    return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbItems.map((item, index) => (
          <React.Fragment key={item.href}>
            <BreadcrumbItem>
              {item.isCurrentPage ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link to={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {index < breadcrumbItems.length - 1 && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
