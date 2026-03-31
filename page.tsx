"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Property = {
  id: string;
  title: string | null;
  city: string | null;
  price_eur: number | null;
  area_m2: number | null;
  price_per_m2: number | null;
  score_total: number | null;
  score_reasons: any;
};

export default function ScannerPage() {
  const [items, setItems] = useState<Property[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setErrorMsg(null);

    const { data, error } = await supabase
      .from("properties")
      .select("id,title,city,price_eur,area_m2,price_per_m2,score_total,score_reasons")
      .order("score_total", { ascending: false });

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setItems((data ?? []) as Property[]);
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <h1 className="text-2xl font-semibold">Star Project — Scanner</h1>

      {errorMsg ? (
        <p className="mt-4 text-red-300">Erreur Supabase : {errorMsg}</p>
      ) : null}

      {!errorMsg && items.length === 0 ? (
        <p className="mt-4 text-white/70">Aucun bien pour l'instant</p>
      ) : null}

      <div className="mt-6 space-y-3">
        {items.map((p) => (
          <Link
            key={p.id}
            href={`/scanner/${p.id}`}
            className="block rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-semibold">{p.title ?? "Sans titre"}</div>
                <div className="mt-1 text-sm text-white/60">
                  {p.city ?? "—"} · {p.price_eur ?? "—"} € · {p.area_m2 ?? "—"} m² ·{" "}
                  {p.price_per_m2 ?? "—"} €/m²
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-white/60">SCORE</div>
                <div className="text-2xl font-semibold leading-none">
                  {Math.round(p.score_total ?? 0)}
                </div>
              </div>
            </div>

            {Array.isArray(p.score_reasons) && p.score_reasons.length > 0 ? (
              <div className="mt-3 text-sm text-white/70">
                Signaux: {p.score_reasons.join(" · ")}
              </div>
            ) : null}
          </Link>
        ))}
      </div>
    </main>
  );
}
