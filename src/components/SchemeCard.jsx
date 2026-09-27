"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Landmark,
  Tag,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronUp,
  CircleCheck,
  CircleX,
} from "lucide-react";

import StatusBadge from "./StatusBadge";

export default function SchemeCard({
  scheme,
  isSaved = false,
  onToggleSave,
  saving = false,
  showEligibility = false,
}) {
  const [showEligibilityDetails, setShowEligibilityDetails] =
    useState(false);

  if (!scheme) return null;

  const matchedCriteria = Array.isArray(scheme.matchedCriteria)
    ? scheme.matchedCriteria
    : [];

  const failedCriteria = Array.isArray(scheme.failedCriteria)
    ? scheme.failedCriteria
    : [];

  const reasons = Array.isArray(scheme.reasons)
    ? scheme.reasons
    : [];

  const totalCriteria =
    matchedCriteria.length + failedCriteria.length;

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div>
        {/* Top Badges & Save Action */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {scheme.level && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                <Landmark className="h-3 w-3" />
                {scheme.level}
              </span>
            )}

            {scheme.department && (
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">
                <Building2 className="h-3 w-3" />
                {scheme.department}
              </span>
            )}

            {scheme.status && <StatusBadge status={scheme.status} />}
          </div>

          {onToggleSave && (
            <button
              type="button"
              onClick={() => onToggleSave(scheme)}
              disabled={saving}
              title={isSaved ? "Remove from saved" : "Save scheme"}
              className={`rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-amber-500 ${
                isSaved
                  ? "bg-amber-50 text-amber-500 ring-1 ring-amber-200"
                  : ""
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${
                  isSaved ? "fill-amber-500" : ""
                }`}
              />
            </button>
          )}
        </div>

        {/* Scheme Title */}
        <h3 className="line-clamp-2 text-lg font-semibold text-slate-900 transition-colors group-hover:text-emerald-700">
          <Link href={`/schemes/${scheme.id}`}>
            {scheme.name}
          </Link>
        </h3>

        {/* Description */}
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {scheme.shortDescription ||
            scheme.description ||
            "No description provided."}
        </p>

        {/* Category & State */}
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          {scheme.category && (
            <span className="inline-flex items-center gap-1 rounded border border-slate-100 bg-slate-50 px-2 py-0.5 text-slate-600">
              <Tag className="h-3 w-3 text-slate-400" />
              {Array.isArray(scheme.category)
                ? scheme.category.join(", ")
                : scheme.category}
            </span>
          )}

          {scheme.state && scheme.state !== "All India" && (
            <span className="rounded border border-slate-100 bg-slate-50 px-2 py-0.5 text-slate-600">
              📍 {scheme.state}
            </span>
          )}
        </div>

        {/* Eligibility */}
        {showEligibility && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            {/* Status */}
            {scheme.eligible ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />

                  <div>
                    <p className="text-xs font-bold text-emerald-800">
                      You meet the eligibility criteria
                    </p>

                    {totalCriteria > 0 && (
                      <p className="mt-0.5 text-[11px] text-emerald-700">
                        {matchedCriteria.length}{" "}
                        {matchedCriteria.length === 1
                          ? "criterion"
                          : "criteria"}{" "}
                        matched
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
                <div className="flex items-start gap-2">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />

                  <div>
                    <p className="text-xs font-bold text-rose-800">
                      Not eligible for this scheme
                    </p>

                    {totalCriteria > 0 && (
                      <p className="mt-0.5 text-[11px] text-rose-700">
                        {failedCriteria.length}{" "}
                        {failedCriteria.length === 1
                          ? "criterion"
                          : "criteria"}{" "}
                        not satisfied
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Details Toggle */}
            {(matchedCriteria.length > 0 ||
              failedCriteria.length > 0 ||
              reasons.length > 0) && (
              <button
                type="button"
                onClick={() =>
                  setShowEligibilityDetails(
                    (previous) => !previous
                  )
                }
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {showEligibilityDetails ? (
                  <>
                    Hide eligibility details
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    View eligibility details
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            )}

            {/* Detailed Eligibility */}
            {showEligibilityDetails && (
              <div className="mt-3 space-y-3">
                {/* Matched Criteria */}
                {matchedCriteria.length > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                    <div className="mb-2 flex items-center gap-1.5">
                      <CircleCheck className="h-4 w-4 text-emerald-600" />

                      <h4 className="text-xs font-bold text-emerald-800">
                        Matched Criteria
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {matchedCriteria.map((criterion, index) => (
                        <span
                          key={`${criterion}-${index}`}
                          className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200"
                        >
                          {criterion}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Failed Criteria */}
                {failedCriteria.length > 0 && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3">
                    <div className="mb-2 flex items-center gap-1.5">
                      <CircleX className="h-4 w-4 text-rose-600" />

                      <h4 className="text-xs font-bold text-rose-800">
                        Criteria Not Satisfied
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {failedCriteria.map((criterion, index) => (
                        <span
                          key={`${criterion}-${index}`}
                          className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-rose-700 ring-1 ring-inset ring-rose-200"
                        >
                          {criterion}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reasons */}
                {reasons.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                    <h4 className="mb-2 text-xs font-bold text-amber-800">
                      Why?
                    </h4>

                    <ul className="space-y-1.5">
                      {reasons.map((reason, index) => (
                        <li
                          key={`${reason}-${index}`}
                          className="flex items-start gap-2 text-[11px] leading-relaxed text-amber-900"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Link
          href={`/schemes/${scheme.id}`}
          className="group/btn inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800"
        >
          View Details

          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>

        <Link
          href={`/apply/${scheme.id}`}
          className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
}

