import { Link, useRouter } from '@tanstack/react-router';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/ui/breadcrumb';

export function AppBreadcrumb() {
  const router = useRouter();

  // Get the current route matches - this gives us the full route hierarchy
  const matches = router.state.matches;

  // Build breadcrumb items from route matches
  const breadcrumbItems = matches.map((match, index) => {
    const isLast = index === matches.length - 1;
    const pathname = match.pathname;

    const label = generateLabelFromPath(pathname);

    return {
      href: pathname,
      label,
      isCurrentPage: isLast
    };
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
          <>
            <BreadcrumbItem key={item.href}>
              {item.isCurrentPage ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link to={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {index < breadcrumbItems.length - 1 && <BreadcrumbSeparator key={`sep-${index}`} />}
          </>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
