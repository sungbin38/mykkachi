import assert from "node:assert/strict";
import test from "node:test";
import { validateBooking } from "../lib/booking";

const base = { product: "report", name: "테스트", email: "t@example.com", birthDate: "1995-03-05", birthTime: "02:00", gender: "female", story: "해외에 살고 있는데 이직운이 궁금합니다" };
test("accepts Korean and overseas phone formats", () => {
  for (const phone of ["010-1234-5678", "010.1234.5678", "+82 10-1234-5678", "+1 213 555 0100", "+1.213.555.0100", "+44 (0)7911 123456",
    "＋81 90-1234-5678", "+61‑412‑345‑678", "+1 213 555 0100 ext 2", "+886 912 345 678", "8613812345678"])
    assert.doesNotThrow(() => validateBooking({ ...base, phone }), phone);
});
test("rejects things that are not phone numbers", () => {
  for (const phone of ["", "12345", "abc-defg-hijk", "010-1234-5678; drop", "1234567890123456789012"])
    assert.throws(() => validateBooking({ ...base, phone }), phone);
});
