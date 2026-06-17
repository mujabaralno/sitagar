import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  // Update the Supabase session token
  const response = await updateSession(request);

  const { pathname } = request.nextUrl;

  // We only protect dashboard routes
  if (pathname.startsWith("/admin") || pathname.startsWith("/superadmin")) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll() {},
        },
      },
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    // If no user, redirect to login
    if (!user) {
      return NextResponse.redirect(new URL("/masuk", request.url));
    }

    // Fetch the profile to get role and status
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, status_pendaftaran")
      .eq("id", user.id)
      .single();

    if (!profile) {
      return NextResponse.redirect(new URL("/masuk", request.url));
    }

    // Role-based protection
    if (pathname.startsWith("/superadmin")) {
      if (profile.role !== "super_admin") {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
    }

    if (pathname.startsWith("/admin")) {
      if (profile.role !== "admin_wisata" && profile.role !== "super_admin") {
        return NextResponse.redirect(new URL("/", request.url));
      }
      
      if (profile.role === "admin_wisata" && profile.status_pendaftaran !== "approved") {
        // Pending admin shouldn't be able to access the dashboard
        // We can redirect them to a specific pending page or back to home
        return NextResponse.redirect(new URL("/daftar?status=pending", request.url));
      }
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
