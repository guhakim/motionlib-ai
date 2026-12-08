"use client";

import { useState } from "react";
import { KakaoAdfitList } from "@/components/kakao-adfit";
import { MotionsitesNavBar } from "@/components/motionsites-navbar";
import { MotionsitesFilterBar } from "@/components/motionsites-filter-bar";
import { MotionsitesTemplateCard } from "@/components/motionsites-template-card";
import { MotionsitesBackgroundsSection, MotionsitesAcademySection } from "@/components/motionsites-sections";
import { TEMPLATES } from "@/lib/template-data";

export default function Home() {
  const [mainTab, setMainTab] = useState("Recent");
  const [subTab, setSubTab] = useState("All");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const visible = TEMPLATES.filter(t =>
    !activeCategory || t.category.toLowerCase().includes(activeCategory.toLowerCase())
  );

  return (
    <div className="ms-page">
      <MotionsitesNavBar />
      <MotionsitesFilterBar
        mainTab={mainTab} setMainTab={setMainTab}
        subTab={subTab} setSubTab={setSubTab}
        activeCategory={activeCategory} setActiveCategory={setActiveCategory}
      />
      <div className="ms-grid-container">
        {visible.length === 0 && <p className="ms-empty">No templates in this category yet.</p>}
        {/* 300x250 광고 4개를 카드 두 줄 바로 아래에 둬요. 첫 화면에서 보여야 노출로 잡혀 수익이 나요.
            카드는 order를 짝수(0, 2, 4…)로 주고, 광고 줄은 화면 폭에 맞는 홀수 order로 끼워 넣어요(globals.css의 .ms-ad-row). */}
        <div className="ms-grid">
          {visible.map((tpl, i) => (
            <div key={tpl.id} className="ms-grid-item" style={{ order: i * 2 }}>
              <MotionsitesTemplateCard tpl={tpl} />
            </div>
          ))}
          <div className="ms-ad-row">
            <KakaoAdfitList />
          </div>
        </div>
      </div>
      <MotionsitesBackgroundsSection />
      <MotionsitesAcademySection />
    </div>
  );
}
