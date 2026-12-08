import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
    let response = NextResponse.next({request});

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(cookie => {
                        request.cookies.set(cookie.name, cookie.value);
                    });
                    response = NextResponse.next({request});
                    cookiesToSet.forEach(cookie => {
                        response.cookies.set(cookie.name, cookie.value, cookie.options);
                    });
                }
            }
        }
    )
    await supabase.auth.getClaims();
    return response;
}