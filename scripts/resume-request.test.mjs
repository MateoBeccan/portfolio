import assert from "node:assert/strict";
import { test } from "node:test";
import { validateRequest } from "../src/lib/resume-request/validation.ts";
import { prepareEmail } from "../src/lib/resume-request/mailto.ts";
import { dictionaries } from "../src/i18n/dictionary.ts";

const draft = {
  fullName: "  李 明  ", email: "alex+test@example.org", company: "",
  locale: "es", reason: "OTHER", message: "",
};

test("normalizes international names and omits empty optional fields", () => {
  const { input } = validateRequest(draft);
  assert.equal(input.fullName, "李 明");
  assert.equal(input.company, undefined);
  assert.equal(input.message, undefined);
});

for (const field of ["fullName", "email", "reason", "locale"]) {
  test("requires " + field, () => {
    assert.ok(validateRequest({ ...draft, [field]: "" }).errors[field]);
  });
}

for (const [field, limit] of [["fullName",100],["company",120],["message",500]]) {
  test(field + " counts Unicode code points at the limit", () => {
    const value = "𠮷".repeat(limit);
    assert.ok(validateRequest({ ...draft, [field]: value }).ok);
    assert.equal(validateRequest({ ...draft, [field]: value + "x" }).errors[field], field);
  });
}

test("name minimum, whitespace and line breaks", () => {
  for (const fullName of ["𠮷","  ","A\r\nB"]) assert.ok(validateRequest({ ...draft, fullName }).errors.fullName);
  assert.ok(validateRequest({ ...draft, fullName: "李明" }).ok);
});

test("email syntax and maximum length", () => {
  const email = "a".repeat(64) + "@" + ("x".repeat(62) + ".").repeat(2) + "y".repeat(63);
  assert.equal(email.length,254);
  assert.ok(validateRequest({ ...draft, email }).ok);
  for (const bad of ["alex@", "a..b@example.org", "a b@example.org", "a@-bad.org", "a@b", email + "x", "a@example.org\r\nBcc:x@example.org"]) {
    assert.equal(validateRequest({ ...draft, email: bad }).errors.email, "email");
  }
});

test("only supported languages and reasons", () => {
  assert.ok(validateRequest({ ...draft, locale: "fr" }).errors.locale);
  assert.ok(validateRequest({ ...draft, reason: "constructor" }).errors.reason);
});

for (const lang of ["es","en"]) {
  test("localized draft in " + lang + " with independent résumé language and encoded body", () => {
    const copy = dictionaries[lang].resume;
    const locale = lang === "es" ? "en" : "es";
    const message = "¿UX? &bcc=x@example.org#%0D%0A\r\nBcc: example";
    const { input } = validateRequest({ ...draft, locale, message });
    const url = new URL(prepareEmail("owner@example.org",copy,input));
    assert.equal(url.protocol,"mailto:");
    assert.equal(url.pathname,"owner@example.org");
    assert.deepEqual([...url.searchParams.keys()],["subject","body"]);
    assert.equal(url.searchParams.get("subject"),copy.subject);
    const body = url.searchParams.get("body");
    for (const part of [message, input.fullName, input.email, copy.languages[locale], copy.form.reasons.OTHER]) {
      assert.ok(body.includes(part));
    }
    assert.throws(()=>prepareEmail("owner@example.org?cc=x",copy,input));
    assert.throws(()=>prepareEmail("owner@example.org",{...copy,subject:"x\r\nCc:y"},input));
  });
}
