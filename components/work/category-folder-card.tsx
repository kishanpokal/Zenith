"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface CategoryFolderCardProps {
  index: number;
  categoryName: string;
  projects: Project[];
  onOpen: (categoryName: string) => void;
}

function FolderSheetThumbnail({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const [src, setSrc] = useState(
    project.thumbnail ||
      (project.youtubeId
        ? `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`
        : "")
  );
  const [didFallback, setDidFallback] = useState(false);

  const fallbackToHq = () => {
    if (!didFallback && project.youtubeId) {
      setDidFallback(true);
      setSrc(`https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`);
    }
  };

  return (
    <div
      className={cn(
        "rounded-[7px] overflow-hidden bg-[#181818] border border-[#303030] group-hover:border-[#665238] shadow-[0_12px_28px_rgba(0,0,0,0.65)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={project.title}
          loading="lazy"
          onError={fallbackToHq}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth <= 120) {
              fallbackToHq();
            }
          }}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-[#1C1C1C]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/65 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

/**
 * Architectural 350x350 Studio Category Folder Card.
 * Renders a classic chamfered folder silhouette with category video stills fanning/splitting
 * out from the top-right pocket and clear Hollywood Noir typography inside the front pocket.
 */
export function CategoryFolderCard({
  index,
  categoryName,
  projects,
  onOpen,
}: CategoryFolderCardProps) {
  const previewItems = projects.slice(0, 3);
  const count = projects.length;
  const folderNum = String(index + 1).padStart(2, "0");

  return (
    <button
      type="button"
      onClick={() => onOpen(categoryName)}
      className="group relative w-full max-w-[350px] aspect-square sm:w-[350px] sm:h-[350px] text-left select-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C49A5A] cursor-pointer"
      aria-label={`Open ${categoryName} folder (${count} videos)`}
      data-cursor="hover"
    >
      {/* TOP-LEFT FOLDER TAB */}
      <div className="relative z-10 w-[48%] h-9 rounded-t-[10px] bg-[#141414] border border-b-0 border-[#303030] group-hover:border-[#665238] px-4 flex items-center gap-2 transition-colors duration-300">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C49A5A] shrink-0" />
        <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#C49A5A] uppercase truncate">
          {folderNum} / VAULT
        </span>
      </div>

      {/* BACK FOLDER BODY + TOP-RIGHT SPLIT / FANNED THUMBNAILS */}
      <div className="relative w-full h-[calc(100%-36px)] rounded-b-[14px] rounded-tr-[14px] bg-[#111111] border border-[#303030] group-hover:border-[#665238] transition-colors duration-300 overflow-visible">
        {/* Subtle Inner Lining Detail */}
        <div className="absolute inset-x-3 top-2.5 h-px bg-[#242424] pointer-events-none" />

        {/* SPLIT / FANNED THUMBNAIL SHEETS EMERGING TOP-RIGHT */}
        <div className="absolute -top-6 right-3 sm:right-4 w-[66%] h-[60%] pointer-events-none z-10">
          {/* Deepest 3rd split still */}
          {previewItems[2] && (
            <FolderSheetThumbnail
              project={previewItems[2]}
              className="absolute right-[72px] top-5 w-[104px] h-[140px] sm:w-[110px] sm:h-[148px] -rotate-[12deg] opacity-75 group-hover:-translate-x-5 group-hover:-translate-y-4 group-hover:-rotate-[16deg] group-hover:opacity-95"
            />
          )}

          {/* Middle 2nd split still */}
          {previewItems[1] && (
            <FolderSheetThumbnail
              project={previewItems[1]}
              className="absolute right-[34px] top-3 w-[108px] h-[146px] sm:w-[116px] sm:h-[156px] -rotate-[4deg] opacity-90 group-hover:-translate-x-2 group-hover:-translate-y-5 group-hover:-rotate-[6deg] group-hover:opacity-100"
            />
          )}

          {/* Lead 1st split still (top-right edge) */}
          {previewItems[0] && (
            <FolderSheetThumbnail
              project={previewItems[0]}
              className="absolute right-0 top-1 w-[114px] h-[154px] sm:w-[122px] sm:h-[164px] rotate-[6deg] group-hover:translate-x-2 group-hover:-translate-y-6 group-hover:rotate-[10deg]"
            />
          )}
        </div>

        {/* FRONT POCKET FLAP OVERLAY */}
        <div className="absolute inset-x-0 bottom-0 h-[57%] z-20 rounded-b-[14px] rounded-tr-[10px] rounded-tl-[4px] bg-gradient-to-b from-[#1A1A1A] via-[#141414] to-[#0D0D0D] border-t border-[#3A3A3A] group-hover:border-t-[#C49A5A] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 shadow-[0_-10px_30px_rgba(0,0,0,0.65)]">
          {/* Brass Pocket Seam Bar */}
          <div>
            <span className="block w-8 h-[2px] bg-[#C49A5A]/75 group-hover:w-14 group-hover:bg-[#C49A5A] transition-all duration-300 mb-3" />

            <div className="font-mono text-[10px] tracking-[0.14em] text-[#888078] uppercase mb-1">
              CATEGORY FOLDER
            </div>

            <h3 className="font-display text-2xl sm:text-[30px] font-medium text-[#F5F0E8] group-hover:text-[#C49A5A] transition-colors duration-200 leading-[1.08] tracking-[-0.015em] line-clamp-2">
              {categoryName}
            </h3>
          </div>

          <div className="pt-3.5 border-t border-[#242424] flex items-center justify-between font-mono text-[11px]">
            <span className="text-[#C1BBB2] tabular-nums">
              <strong className="text-[#F5F0E8] font-bold">{count}</strong>{" "}
              {count === 1 ? "VIDEO" : "VIDEOS"}
            </span>

            <span className="inline-flex items-center gap-1.5 text-[#C49A5A] font-bold uppercase tracking-[0.1em]">
              <span>OPEN FOLDER</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
