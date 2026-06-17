import Link from "next/link";
import { LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { createClient } from "@/lib/supabase/server";
import { getProfileById } from "@/lib/data";

export async function UserButton() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Button asChild variant="default" size="sm" className="gap-2">
        <Link href="/masuk">
          <LogIn className="size-4" />
          Masuk
        </Link>
      </Button>
    );
  }

  const profile = await getProfileById(user.id);

  return <UserNav user={user} profile={profile} />;
}
