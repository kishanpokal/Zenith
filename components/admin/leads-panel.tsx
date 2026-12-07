"use client";

import React, { useState, useMemo } from "react";
import {
  Inbox,
  Mail,
  Copy,
  Trash2,
  RefreshCw,
  Search,
  X,
  Clock,
  Briefcase,
  DollarSign,
} from "lucide-react";
import { LeadRecord } from "./types";

interface LeadsPanelProps {
  leads: LeadRecord[];
  loading: boolean;
  onRefresh: () => void;
  onUpdateStatus: (
    lead: LeadRecord,
    status: NonNullable<LeadRecord["status"]>
  ) => void;
  onRequestDeleteLead: (lead: LeadRecord) => void;
  onNotifyInfo: (msg: string) => void;
}

const STATUS_META: Record<
  NonNullable<LeadRecord["status"]>,
  { label: string; colorVar: string; bgVar: string; borderVar: string }
> = {
  new: {
    label: "New",
    colorVar: "var(--adm-accent)",
    bgVar: "var(--adm-accent-soft)",
    borderVar: "var(--adm-accent-border)",
  },
  contacted: {
    label: "Contacted",
    colorVar: "var(--adm-info)",
    bgVar: "var(--adm-info-soft)",
    borderVar: "var(--adm-info-border)",
  },
  booked: {
    label: "Booked",
    colorVar: "var(--adm-success)",
    bgVar: "var(--adm-success-soft)",
    borderVar: "var(--adm-success-border)",
  },
  archived: {
    label: "Archived",
    colorVar: "var(--adm-muted)",
    bgVar: "var(--adm-surface-2)",
    borderVar: "var(--adm-border)",
  },
};

export function LeadsPanel({
  leads,
  loading,
  onRefresh,
  onUpdateStatus,
  onRequestDeleteLead,
  onNotifyInfo,
}: LeadsPanelProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const currentStatus = lead.status || "new";
      if (statusFilter !== "all" && currentStatus !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hit =
          lead.name.toLowerCase().includes(q) ||
          lead.email.toLowerCase().includes(q) ||
          (lead.projectType || "").toLowerCase().includes(q) ||
          (lead.message || "").toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [leads, statusFilter, search]);

  const formatDate = (iso?: string) => {
    if (!iso) return "Recent";
    try {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <section className="adm-card overflow-hidden">
      {/* Header & Filters */}
      <div className="p-5 sm:p-6 border-b border-[var(--adm-border)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[var(--adm-text)]">
              Client Inquiries ({filteredLeads.length})
            </h2>
            <p className="text-xs text-[var(--adm-muted)] mt-0.5">
              Project briefs submitted through your website contact form.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="adm-btn-secondary min-h-[36px] py-1.5 px-3 text-xs self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by client name, email, or message..."
              className="adm-input pl-10 pr-9"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--adm-muted)] hover:text-[var(--adm-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter inquiries by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="adm-select w-full sm:w-44"
          >
            <option value="all">All Inquiries</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="booked">Booked</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Body */}
      {loading ? (
        <div className="py-20 text-center space-y-2.5">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto text-[var(--adm-accent)]" />
          <p className="text-sm text-[var(--adm-muted)]">
            Loading client inquiries...
          </p>
        </div>
      ) : filteredLeads.length === 0 ? (
        <div className="py-16 px-4 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[var(--adm-surface-2)] border border-[var(--adm-border)] flex items-center justify-center mx-auto text-[var(--adm-muted)]">
            <Inbox className="w-5 h-5" />
          </div>
          <div className="text-sm font-medium text-[var(--adm-text)]">
            {leads.length === 0
              ? "No client inquiries received yet"
              : "No inquiries match your filter"}
          </div>
          <p className="text-xs text-[var(--adm-muted)] max-w-md mx-auto">
            {leads.length === 0
              ? "When prospective clients submit the booking form on your portfolio, their message and budget will appear here."
              : "Try clearing the search or choosing a different status filter."}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--adm-border)]">
          {filteredLeads.map((lead) => {
            const st = lead.status || "new";
            const meta = STATUS_META[st] || STATUS_META.new;

            return (
              <div
                key={lead.id}
                className="p-5 sm:p-6 space-y-3.5 hover:bg-[var(--adm-hover)]/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-sm sm:text-base font-semibold text-[var(--adm-text)]">
                        {lead.name}
                      </h3>
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                        style={{
                          color: meta.colorVar,
                          backgroundColor: meta.bgVar,
                          borderColor: meta.borderVar,
                        }}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--adm-muted)] mt-1">
                      <span className="inline-flex items-center gap-1 text-[var(--adm-text-2)]">
                        <Mail className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
                        <span>{lead.email}</span>
                      </span>
                      {lead.projectType && (
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>{lead.projectType}</span>
                        </span>
                      )}
                      {lead.budget && (
                        <span className="inline-flex items-center gap-1">
                          <DollarSign className="w-3.5 h-3.5" />
                          <span>{lead.budget}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{formatDate(lead.createdAt)}</span>
                      </span>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <select
                      aria-label={`Status for ${lead.name}`}
                      value={st}
                      onChange={(e) =>
                        onUpdateStatus(
                          lead,
                          e.target.value as NonNullable<LeadRecord["status"]>
                        )
                      }
                      className="adm-select w-auto min-h-[34px] py-1 px-2.5 text-xs"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="booked">Booked</option>
                      <option value="archived">Archived</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(lead.email);
                        onNotifyInfo(`Copied ${lead.email}`);
                      }}
                      title="Copy email"
                      className="adm-btn-secondary min-h-[34px] py-1 px-2.5 text-xs"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy Email</span>
                    </button>

                    <a
                      href={`mailto:${lead.email}?subject=${encodeURIComponent(
                        `Re: Zenith Video Editing — ${lead.projectType || "Project Inquiry"}`
                      )}`}
                      className="adm-btn-primary min-h-[34px] py-1 px-3 text-xs"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Reply</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onRequestDeleteLead(lead)}
                      aria-label={`Delete inquiry from ${lead.name}`}
                      className="p-2 rounded-lg bg-[var(--adm-surface-2)] hover:bg-[var(--adm-danger-soft)] border border-[var(--adm-border)] hover:border-[var(--adm-danger-border)] text-[var(--adm-muted)] hover:text-[var(--adm-danger)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {lead.message && (
                  <div className="adm-card-nested p-3.5 text-xs sm:text-[13px] text-[var(--adm-text-2)] whitespace-pre-wrap leading-relaxed">
                    {lead.message}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
