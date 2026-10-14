import { describe, expect, it } from "vitest";

import { CONJUGATION_FORM_SECTIONS, lessonSectionForForm } from "@/lib/conjugation/form-sections";
import { conjugationForms } from "@/lib/conjugation/forms";

describe("CONJUGATION_FORM_SECTIONS", () => {
  it("only references existing forms", () => {
    const ids = new Set(conjugationForms.map((form) => form.id));
    expect(Object.keys(CONJUGATION_FORM_SECTIONS).filter((id) => !ids.has(id))).toEqual([]);
  });

  it("points to a lesson section that exists (titles renamed in a lesson break the link)", () => {
    expect(Object.keys(CONJUGATION_FORM_SECTIONS).filter((id) => !lessonSectionForForm(id))).toEqual([]);
  });
});
