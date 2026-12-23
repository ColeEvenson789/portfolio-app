"use client";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase/client";

type LogoutButtonProps = {
    className?: string;
};

export default function LogoutButton({ className }: LogoutButtonProps) {    
    const router = useRouter();
    const supabase = createClient();
    
    async function handleLogout() {
        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error("Error signing out:", error);
        } else {
            router.push("/");
        } 
    }

    return (
        <button
            onClick={handleLogout}
            className={`px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors ${className ?? ""}`}        >
            Logout
        </button>
    );
}