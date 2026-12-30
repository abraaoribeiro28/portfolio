import { cacheLife } from "next/cache";
import { siteConfig } from "@/config/site";

/** Cached, so the page stays static and the year still turns by itself. */
export async function Copyright() {
  "use cache";
  cacheLife("days");

  return (
    <p className="text-sm">
      © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos
      reservados.
    </p>
  );
}
