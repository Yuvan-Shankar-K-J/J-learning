'use client';

import React from 'react';

interface ThreeBigQuestionsGridProps {
  why: React.ReactNode;
  where: React.ReactNode;
  purpose: React.ReactNode;
  whyTitle?: string;
  whereTitle?: string;
  purposeTitle?: string;
  className?: string;
}

export default function ThreeBigQuestionsGrid({
  why,
  where,
  purpose,
  whyTitle = 'Why is it used?',
  whereTitle = 'Where do we see it?',
  purposeTitle = 'What is its purpose?',
  className = '',
}: ThreeBigQuestionsGridProps) {
  const cards = [
    { icon: '❓', title: whyTitle, body: why },
    { icon: '📍', title: whereTitle, body: where },
    { icon: '🎯', title: purposeTitle, body: purpose },
  ];

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-3 ${className}`}>
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl bg-[#FBF7F2] dark:bg-[#1a1a1e] border border-black/5 dark:border-white/10 p-4 space-y-1.5"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#181814] dark:text-white">
            <span>{card.icon}</span>
            <span>{card.title}</span>
          </div>
          <p className="text-xs leading-relaxed text-[#6a6670] dark:text-slate-300">{card.body}</p>
        </div>
      ))}
    </div>
  );
}
