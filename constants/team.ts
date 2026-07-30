/**
 * People and affiliations.
 *
 * No photographs are available, so `PersonCard` renders a monogram derived
 * from the name rather than an image placeholder.
 *
 * Names use the spelling from the source that credits each person: the SoMeT
 * 2026 author lists for the paper authors, the thesis title slides for the
 * supervisors and students. Mixing name orders across the two groups is
 * intentional — each entry matches its citable form.
 */

import type { Person } from "@/types";

export const PEOPLE: readonly Person[] = [
  { name: "Ngoc-Phu Dang", key: "phu", group: "research" },
  { name: "Khanh Le", key: "khanh", group: "research" },
  { name: "Viet-Hung Nguyen", key: "hung", group: "research" },
  { name: "Thai-An Pham", key: "an", group: "research" },
  { name: "Nhut-Huan La-Quoc", key: "huan", group: "research" },

  { name: "Assoc. Prof. Dr. Thoai Nam", key: "thoaiNam", group: "supervisor" },
  { name: "Dr. Thanh-Dang Diep", key: "dang", group: "supervisor" },
  { name: "Dr. Nguyễn Lê Duy Lai", key: "lai", group: "supervisor" },
];

export const RESEARCH_TEAM = PEOPLE.filter((p) => p.group === "research");
export const SUPERVISORS = PEOPLE.filter((p) => p.group === "supervisor");

/** Host institutions, in the order they appear on the papers' title blocks. */
export const AFFILIATIONS = [
  "faculty",
  "hpcc",
  "aist",
] as const;

/**
 * Grant that funded the VizMon work, acknowledged in the SoMeT 2026 architecture
 * paper. The MLFA paper's acknowledgement names no grant, which is why the
 * rendered sentence scopes itself to the monitoring work rather than claiming
 * the award covers everything on this site.
 *
 * Reproduced verbatim because funding acknowledgements are contractual.
 */
export const GRANT =
  "Ho Chi Minh City University of Technology (HCMUT), VNU-HCM, under grant number SVOISP-2025-KH&KTMT - 05";
