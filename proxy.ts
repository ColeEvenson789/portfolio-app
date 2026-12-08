import { updateSession } from "@/app/lib/supabase/proxy";
import { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    return updateSession(request);
}