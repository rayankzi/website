import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PrimaryLayout } from "@/layouts/primary";

export default function NotFound() {
  return (
    <PrimaryLayout>
      <Header />
      <main
        id="main"
        className="flex flex-1 flex-col items-start justify-center gap-4 py-16"
      >
        <p className="meta">404</p>
        <h1 className="page-heading">Page not found</h1>
        <Link href="/" className="text-link">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back home
        </Link>
      </main>
      <Footer />
    </PrimaryLayout>
  );
}
