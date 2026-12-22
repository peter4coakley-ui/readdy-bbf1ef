import { useState } from "react";
import { Link } from "react-router-dom";
import { business, formEndpoint } from "@/data/business";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = new FormData(form);

    const trap = String(payload.get("contact_alt") || "").trim();
    if (trap) {
      setStatus("success");
      form.reset();
      return;
    }
    payload.delete("contact_alt");

    setStatus("loading");
    setErrorMessage("");

    try {
      const body = new URLSearchParams();
      payload.forEach((value, key) => body.append(key, String(value)));

      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      const responseText = await response.text();
      let parsed: { code?: string; meta?: { message?: string; detail?: string } } = {};
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = {};
      }
      const serverMessage =
        parsed?.meta?.message || parsed?.meta?.detail || responseText || "Submission failed.";

      if (response.ok && parsed?.code === "OK" && !/spam/i.test(serverMessage)) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(serverMessage);
      }
    } catch {
      setStatus("error");
      setErrorMessage("We could not send that. Please call or text us instead.");
    }
  };

  return (
    <section id="estimate" className="scroll-mt-[88px] bg-foreground-950">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="font-label flex items-center gap-3 text-[11px] text-primary-500">
              <span className="h-px w-8 bg-primary-500"></span> Get an estimate
            </div>
            <h2 className="font-display mt-4 text-[40px] leading-[0.94] text-background-50 sm:text-[52px]">
              Tell us what it's doing wrong.
            </h2>
            <p className="mt-5 max-w-[420px] text-[14.5px] leading-relaxed text-background-50/60">
              Send the details and Billy will get back to you about the job. Prefer to talk it through? Call
              or text directly.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={business.phoneHref}
                className="flex items-center gap-4 border border-background-50/15 p-4 transition-colors hover:border-primary-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary-500 text-background-50">
                  <i className="ri-phone-fill"></i>
                </span>
                <div>
                  <div className="font-label text-[9.5px] tracking-[0.16em] text-background-50/45">
                    Call or text
                  </div>
                  <div className="mt-0.5 font-display text-[20px] text-background-50">
                    {business.phoneDisplay}
                  </div>
                </div>
              </a>
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border border-background-50/15 p-4 transition-colors hover:border-primary-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-background-50/20 text-background-50">
                  <i className="ri-instagram-line"></i>
                </span>
                <div>
                  <div className="font-label text-[9.5px] tracking-[0.16em] text-background-50/45">
                    See the work
                  </div>
                  <div className="mt-0.5 text-[14.5px] font-medium text-background-50">@b.o.mechanical</div>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-background-50/20 text-background-50">
                  <i className="ri-map-pin-line"></i>
                </span>
                <div>
                  <div className="font-label text-[9.5px] tracking-[0.16em] text-background-50/45">
                    Service area
                  </div>
                  <div className="mt-0.5 text-[14.5px] font-medium text-background-50">
                    {business.serviceArea}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              data-readdy-form
              id="bo-mechanical-estimate"
              className="box-border w-full bg-background-50 p-5 md:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block min-w-0">
                  <span className="text-[12px] font-semibold text-foreground-800">Name</span>
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="First and last"
                    className="box-border mt-1.5 w-full border border-foreground-950/15 bg-background-50 px-3.5 py-3 text-sm text-foreground-950 placeholder:text-foreground-400 focus:border-primary-500 focus:outline-none"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="text-[12px] font-semibold text-foreground-800">Phone</span>
                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="Best number to reach you"
                    className="box-border mt-1.5 w-full border border-foreground-950/15 bg-background-50 px-3.5 py-3 text-sm text-foreground-950 placeholder:text-foreground-400 focus:border-primary-500 focus:outline-none"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="text-[12px] font-semibold text-foreground-800">Email</span>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    className="box-border mt-1.5 w-full border border-foreground-950/15 bg-background-50 px-3.5 py-3 text-sm text-foreground-950 placeholder:text-foreground-400 focus:border-primary-500 focus:outline-none"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="text-[12px] font-semibold text-foreground-800">Town</span>
                  <input
                    required
                    name="town"
                    type="text"
                    placeholder="City or town in New Jersey"
                    className="box-border mt-1.5 w-full border border-foreground-950/15 bg-background-50 px-3.5 py-3 text-sm text-foreground-950 placeholder:text-foreground-400 focus:border-primary-500 focus:outline-none"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="text-[12px] font-semibold text-foreground-800">Property type</span>
                  <select
                    required
                    name="property_type"
                    defaultValue=""
                    className="box-border mt-1.5 w-full border border-foreground-950/15 bg-background-50 px-3.5 py-3 text-sm text-foreground-950 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    <option>Residential</option>
                    <option>Commercial</option>
                  </select>
                </label>
                <label className="block min-w-0">
                  <span className="text-[12px] font-semibold text-foreground-800">What do you need?</span>
                  <select
                    required
                    name="service_needed"
                    defaultValue=""
                    className="box-border mt-1.5 w-full border border-foreground-950/15 bg-background-50 px-3.5 py-3 text-sm text-foreground-950 focus:border-primary-500 focus:outline-none"
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    <option>Repair</option>
                    <option>New installation / replacement</option>
                    <option>Maintenance / tune-up</option>
                    <option>Ductless mini-split</option>
                    <option>Commercial service</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="block min-w-0 sm:col-span-2">
                  <span className="text-[12px] font-semibold text-foreground-800">
                    Details <span className="font-normal text-foreground-500">(optional)</span>
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    maxLength={500}
                    placeholder="Equipment type, what it's doing, anything already tried."
                    className="box-border mt-1.5 w-full resize-none border border-foreground-950/15 bg-background-50 px-3.5 py-3 text-sm text-foreground-950 placeholder:text-foreground-400 focus:border-primary-500 focus:outline-none"
                  ></textarea>
                </label>
              </div>

              <div className="hp-field">
                <label>
                  Company website
                  <input
                    type="text"
                    name="contact_alt"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    readOnly
                    defaultValue=""
                  />
                </label>
              </div>

              <p className="mt-5 text-[11.5px] leading-relaxed text-foreground-600">
                We collect your name, phone, email, town, property type and message so B.O. Mechanical can
                respond to this request. By submitting, you agree to be contacted about this job. Read our{" "}
                <Link
                  to="/privacy-policy"
                  className="font-medium text-foreground-900 underline decoration-primary-500 underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-[11.5px] text-foreground-600">
                  <i className="ri-lock-line text-primary-600"></i> Your details stay with us.
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap bg-primary-500 px-6 py-3.5 font-label text-[13px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                >
                  {status === "loading" ? (
                    <>
                      <i className="ri-loader-4-line animate-spin"></i> Sending
                    </>
                  ) : (
                    <>
                      Request Estimate <i className="ri-arrow-right-line"></i>
                    </>
                  )}
                </button>
              </div>

              {status === "success" && (
                <div className="mt-4 flex items-start gap-2.5 border border-primary-500/30 bg-primary-50 p-4 text-[13px] text-foreground-900">
                  <i className="ri-checkbox-circle-line mt-0.5 text-primary-600"></i>
                  <div>Request received. Billy will be in touch about the job.</div>
                </div>
              )}
              {status === "error" && (
                <div className="mt-4 flex items-start gap-2.5 border border-primary-900/30 bg-primary-100 p-4 text-[13px] text-foreground-900">
                  <i className="ri-error-warning-line mt-0.5 text-primary-700"></i>
                  <div>{errorMessage}</div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}