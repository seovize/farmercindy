import Link from "next/link";
import { BookOpen, Home, Sprout } from "lucide-react";
import { FarmerCindyBrand } from "@/components/FarmerCindyBrand";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#06080A] text-slate-100">
      <div className="max-w-md w-full text-center rounded-4xl bg-[#0D131C] p-8 md:p-12 border border-sky-400/30 shadow-2xl">
        <div className="w-20 h-20 rounded-3xl bg-[#0F3D6E] text-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-md border border-sky-400/40">
          <Sprout className="w-10 h-10 text-[#FACC15]" />
        </div>

        <span className="text-xs font-black uppercase tracking-wider text-[#FACC15] bg-[#0F3D6E] px-3 py-1 rounded-full border border-sky-400/30">
          Page Not Found (404)
        </span>

        <h1 className="mt-4 text-3xl font-heading font-black text-white">
          This Garden Patch Hasn&apos;t Sprouted Yet!
        </h1>

        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
          The page you are looking for might have been moved. Let&apos;s head back to{" "}
          <FarmerCindyBrand iconSize="xs" suffix="'s" className="text-sm mx-0.5" /> sunny farm!
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-black text-black bg-[#FACC15] hover:bg-yellow-300 shadow-md transition"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/books"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#1E5AA8] hover:bg-[#2563EB] transition border border-sky-400/40"
          >
            <BookOpen className="w-4 h-4" />
            <span>Browse Books</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
