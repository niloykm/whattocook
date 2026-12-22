"use client";

import React, { useEffect } from "react";
import WhatToCookLogo from "@/components/WhatToCookLogo";
import IngredientImage from "@/components/IngredientImage";

type Props = {
  recipe: any;
};

export default function PrintViewClient({ recipe }: Props) {
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        window.print();
      } catch {}
    }, 800);
    return () => clearTimeout(t);
  }, []);

  if (!recipe) return null;

  return (
    <div className="max-w-3xl mx-auto p-6 sm:p-10 text-[#1C1714] bg-white min-h-screen">
      <div className="no-print flex justify-between items-center mb-8 bg-[#FAF6F0] p-4 rounded-2xl border border-[#DDD4C8]">
        <WhatToCookLogo size={26} />
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => window.close()}
            className="btn-b4-ghost min-h-[40px] px-4 py-1.5 text-xs"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-b4 min-h-[40px] px-5 py-1.5 text-xs"
          >
            Print Now
          </button>
        </div>
      </div>

      <header className="mb-6 border-b border-[#DDD4C8] pb-5 space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-[#A53214]">
          {recipe.cuisine} · {recipe.category}
        </p>
        <h1 className="font-display text-3xl font-semibold text-[#1C1714]">
          {recipe.title_en || recipe.title_bn}
        </h1>
        <div className="text-xs font-mono text-[#584B42] tabular-nums">
          Prep: {recipe.prep_time}m · Cook: {recipe.cook_time}m · Servings: {recipe.servings}
        </div>
      </header>

      {recipe.image && (
        <div className="mb-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DDD4C8]">
          <img
            src={recipe.image}
            alt={recipe.title_en}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <section className="mb-6">
        <h2 className="font-display text-xl font-semibold mb-3">Ingredients</h2>
        <ul className="space-y-2 text-sm">
          {recipe.ingredients?.map((it: any, idx: number) => {
            const ingName = it.ingredient?.name_en || it.name || it.name_en || "";
            return (
              <li key={idx} className="flex items-center gap-3 py-1 border-b border-[#EFE8DF] last:border-0">
                <IngredientImage name={ingName} size="sm" />
                <span className="font-mono text-[#A53214] font-semibold tabular-nums">
                  {it.quantity ? `${it.quantity} ` : ""}
                  {it.unit_en ? `${it.unit_en}` : ""}
                </span>
                <span className="text-[#1C1714]">{ingName}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold mb-2">Instructions</h2>
        <ol className="list-decimal pl-5 space-y-2.5 text-sm leading-relaxed">
          {recipe.steps?.map((s: any, i: number) => (
            <li key={s.id || i}>{s.instruction_en || s.instruction_bn}</li>
          ))}
        </ol>
      </section>

      <style>{`@media print { body { -webkit-print-color-adjust: exact; } .no-print { display: none; } }`}</style>
    </div>
  );
}
