/**
 * Publications and theses.
 *
 * `url` and `doi` are deliberately absent. Both papers are camera-ready for
 * SoMeT 2026 but the conference has not taken place, so no DOI exists yet and
 * the proceedings are not published. `PublicationCard` renders a plain
 * citation when neither field is set and a link as soon as one is — filling
 * them in later needs no component change.
 *
 * Author lists are spelled exactly as they appear in each cited source, which
 * is why the papers use Western name order and the theses use Vietnamese.
 */

import type { Publication } from "@/types";

export const SOMET_2026 =
  "25th International Conference on Intelligent Software Methodologies, Tools, and Techniques (SoMeT 2026)";

export const PUBLICATIONS: readonly Publication[] = [
  {
    key: "vizmon",
    authors: [
      "Ngoc-Phu Dang",
      "Khanh Le",
      "Viet-Hung Nguyen",
      "Thai-An Pham",
      "Nhut-Huan La-Quoc",
      "Nam Thoai",
    ],
    venue: SOMET_2026,
    year: "2026",
    type: "paper",
  },
  {
    key: "mlfa",
    authors: ["Khanh Le", "Ngoc-Phu Dang", "Thanh-Dang Diep", "Nam Thoai"],
    venue: SOMET_2026,
    year: "2026",
    type: "paper",
  },
  {
    key: "masterThesis",
    authors: ["Lê Bảo Khánh"],
    venue: "Ho Chi Minh City University of Technology (HCMUT), VNU-HCM",
    year: "2026",
    type: "thesis",
  },
  {
    key: "capstone",
    // Spelled as on the capstone title slide, which gives these three names
    // without diacritics. Not "corrected" here — guessing accents onto a
    // person's name is worse than reproducing the form they published.
    authors: ["Dang Ngoc Phu", "Nguyen Viet Hung", "Pham Thai An"],
    venue: "Ho Chi Minh City University of Technology (HCMUT), VNU-HCM",
    year: "2026",
    type: "thesis",
  },
] as const;
