"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

type AccordionItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: AccordionItem[];
  allowMultiple?: boolean;
};

export function FAQAccordion({ items, allowMultiple = false }: FAQAccordionProps) {
  const baseId = useId();
  const [openItems, setOpenItems] = useState<number[]>([0]);

  function toggleItem(index: number) {
    setOpenItems((current) => {
      const isOpen = current.includes(index);
      if (allowMultiple) {
        return isOpen ? current.filter((item) => item !== index) : [...current, index];
      }
      return isOpen ? [] : [index];
    });
  }

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
      {items.map((item, index) => {
        const isOpen = openItems.includes(index);
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-slate-900 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>{item.question}</span>
                <ChevronDown className={cn("h-5 w-5 shrink-0 text-slate-500 transition", isOpen && "rotate-180")} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 text-sm leading-7 text-slate-600"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
