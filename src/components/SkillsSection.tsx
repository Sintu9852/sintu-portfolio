"use client";

import React from "react";
import {
  Atom,
  Braces,
  Code2,
  Database,
  FileCode2,
  Globe,
  Layers,
  Network,
  Palette,
  Server,
  Shield,
  Smartphone,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrushPaintedText } from "./BrushText";

function SkillIcon({ iconKey }: { iconKey: string }) {
  const cls = "h-3.5 w-3.5 text-[#8B121C] shrink-0";
  switch (iconKey) {
    case "code":
      return <Code2 className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "braces":
      return <Braces className={cls} />;
    case "atom":
      return <Atom className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "filecode":
      return <FileCode2 className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "server":
      return <Server className={cls} />;
    case "workflow":
      return <Workflow className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "shield":
      return <Shield className={cls} />;
    case "network":
      return <Network className={cls} />;
    case "database":
      return <Database className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="paper-grain border-b border-[#DCD6CA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-hand text-xl text-[#8B121C] -rotate-1 mb-3.5 sm:mb-4">
              technical capabilities
            </p>
            <BrushPaintedText
              as="h2"
              text="TOOLS & STACK"
              triggerOnView
              duration={0.9}
              className="font-display text-[44px] sm:text-[62px] md:text-[74px] leading-[0.92] text-[#1A1918]"
            />
          </div>
          <p className="font-hand text-xl text-[#6E6A63] rotate-1">
            web · mobile · backend · database
          </p>
        </div>

        {/* Clean Swiss-Grid Editorial Skill Categories */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.skillCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-[6px] border border-[#DCD6CA] bg-[#FAF8F3] p-5 flex flex-col justify-between transition-colors hover:border-[#8B121C]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2.5 mb-4">
                  <span className="font-mono-label text-[10.5px] font-semibold text-[#1A1918]">
                    {category.title}
                  </span>
                  <span className="font-mono-label text-[10px] text-[#8B121C]">
                    {category.index}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-2.5 rounded-[4px] border border-transparent px-2 py-1.5 -mx-2 hover:border-[#DCD6CA] hover:bg-[#F3EFE6] transition-colors"
                    >
                      <SkillIcon iconKey={skill.iconKey} />
                      <span className="text-sm font-medium text-[#1A1918]">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
