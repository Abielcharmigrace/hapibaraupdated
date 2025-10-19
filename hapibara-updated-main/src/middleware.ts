import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Public routes that don't require authentication
    const publicRoutes = [
      "/auth/signin",
      "/auth/signup", 
      "/auth/error",
      "/auth/verify-email",
      "/landing",
      "/api/auth",
      "/api/auth/verify-email",
      "/api/auth/resend-verification"
    ];

    // API routes that should be accessible
    const apiRoutes = pathname.startsWith("/api/");

    // Static files and assets
    const staticFiles = pathname.startsWith("/_next/") || 
                       pathname.startsWith("/favicon") ||
                       pathname.match(/\.(ico|png|jpg|jpeg|gif|svg|css|js|woff|woff2|ttf|eot)$/);

    // Check if the current path is a public route, API route, or static file
    const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));
    const isApiRoute = apiRoutes;
    const isStaticFile = staticFiles;

    // Allow static files and API routes to pass through
    if (isStaticFile || isApiRoute) {
      return NextResponse.next();
    }

    // If user is authenticated and trying to access auth pages, redirect to home
    if (token && isPublicRoute) {
      return NextResponse.redirect(new URL("/home", req.url));
    }

    // If user is not authenticated and trying to access protected routes
    if (!token && !isPublicRoute && pathname !== "/") {
      return NextResponse.redirect(new URL("/", req.url));
    }

    // Handle root route ("/") logic - let it pass through to the page component
    if (pathname === "/") {
      return NextResponse.next();
    }

    // Handle dynamic routes - let them pass through for proper 404 handling
    if (pathname.startsWith("/events/") || 
        pathname.startsWith("/recipes/") ||
        pathname.startsWith("/api/v1/")) {
      return NextResponse.next();
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        
        // Allow access to public routes and API routes
        const publicRoutes = [
          "/auth/signin",
          "/auth/signup", 
          "/auth/error",
          "/auth/verify-email",
          "/landing",
          "/api/auth",
          "/api/auth/verify-email",
          "/api/auth/resend-verification"
        ];

        const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));
        const isApiRoute = pathname.startsWith("/api/");
        const isStaticFile = pathname.startsWith("/_next/") || 
                           pathname.startsWith("/favicon") ||
                           pathname.match(/\.(ico|png|jpg|jpeg|gif|svg|css|js|woff|woff2|ttf|eot)$/);
        
        if (isPublicRoute || isApiRoute || isStaticFile || pathname === "/") {
          return true;
        }

        // For protected routes, require authentication
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
