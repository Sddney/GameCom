import type { Metadata } from "next";
import { PixelLabel } from "@/components/ui";

export const metadata: Metadata = { title: "Contacts · GameCom" };

// Not designed in Canva yet – placeholder in the same style.
export default function ContactsPage() {
  return (
    <section className="max-w-3xl">
      <PixelLabel>Contacts</PixelLabel>
      <div className="mt-6 rounded-3xl bg-crimson-deep px-8 py-8 text-lg text-white/80">
        <p>Questions or feedback? Reach us at</p>
        <a href="mailto:hello@example.com" className="mt-2 inline-block text-2xl font-semibold text-white underline decoration-violet decoration-2 underline-offset-4">
          hello@example.com
        </a>
      </div>
    </section>
  );
}
