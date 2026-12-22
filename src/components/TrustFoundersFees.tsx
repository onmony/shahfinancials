import { ExternalLink, Play, ShieldCheck, Star, UserRound, CheckCircle2, Info } from "lucide-react";
import { BRAND, GOOGLE_REVIEWS } from "../lib/data";
import { ConversionNudge } from "./ConversionNudge";

interface TrustFoundersFeesProps {
  onBook: () => void;
}

export function TrustFoundersFees({ onBook }: TrustFoundersFeesProps) {
  const { prakash, darshini, pmsAprn } = BRAND.registrations;

  return (
    <section id="founders-fees" className="sf-mist-band py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
        {/* Founders */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#85611F]">
              Meet Your Guides
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2942]">
              A family-run practice built on long-term accountability
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              When you call Shah Financial, you speak with qualified planners who know your family&apos;s goals—not a rotating call-centre queue.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {[prakash, darshini].map((founder) => (
              <div
                key={founder.arn}
                className="sf-lift lg:col-span-4 rounded-2xl border border-white bg-white p-6 flex flex-col justify-between space-y-5 shadow-sm border-t-4 border-t-[#0F4C3A]"
              >
                <div className="space-y-4">
                  {/* Refined Portrait Placeholder Slot */}
                  <div className="flex items-center gap-4">
                    <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#0F2942]/5 border border-dashed border-[#CBD5E1] text-[#0F2942]">
                      <UserRound className="size-7 text-[#64748B]" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#0F2942]">
                        {founder.name}
                      </h3>
                      <p className="text-xs font-medium text-[#0F4C3A]">{founder.role}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-[#FBF7EE] text-[#85611F] text-[11px] font-semibold">
                        {founder.credentials}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">{founder.bio}</p>
                </div>

                <div className="pt-3 border-t border-[#E2E8E4] flex items-center justify-between text-xs text-[#64748B] tabular-nums">
                  <span>{founder.arn}</span>
                  <span>EUIN: {founder.euin}</span>
                </div>
              </div>
            ))}

            {/* Refined Founder Video Placeholder Slot */}
            <div className="lg:col-span-4 rounded-2xl border border-[#E2E8E4] bg-[#0F2942] text-white p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#E5C98B]">
                  <Play className="size-3 fill-[#E5C98B]" />
                  60-Second Founder Introduction
                </span>
                <h3 className="font-display font-bold text-xl leading-snug">
                  Hear our philosophy directly from Prakash &amp; Darshini Shah
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Founder portrait photography and the 60-second introduction video will appear here once final media is uploaded.
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-2 text-xs text-white/85">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#10B981] shrink-0" />
                  <span>PMS Distributor Registration: {pmsAprn}</span>
                </div>
                <a
                  href={BRAND.amfiVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E5C98B] hover:text-white underline underline-offset-2"
                >
                  Verify our ARN credentials on AMFI India
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Plain-English "How We're Paid" */}
        <div className="rounded-2xl border border-white bg-white p-6 sm:p-9 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                Radical Fee Transparency
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                How We&apos;re Paid: Regular vs Direct Plans, Explained Plainly
              </h2>
            </div>
            <a
              href={BRAND.commissionDisclosureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#0B3B2D] underline underline-offset-4 shrink-0"
            >
              Read Commission Disclosure
              <ExternalLink className="size-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-[#A7F3D0] bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base text-[#0F2942]">
                  Regular Plans (With Shah Financial)
                </h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#0F4C3A]">
                  Guided
                </span>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                You pay no separate upfront advisory invoice for mutual fund distribution. Asset Management Companies (AMCs) pay us an ongoing trail commission built into the Regular plan expense ratio.
              </p>
              <div className="flex items-start gap-2 text-xs text-[#1E293B]">
                <CheckCircle2 className="size-4 text-[#15803D] shrink-0 mt-0.5" />
                <span>Covers goal planning, portfolio consolidation, annual reviews, and calm behavioural coaching.</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8E4] bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base text-[#0F2942]">
                  Direct Plans (Do-It-Yourself)
                </h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F3F6F4] text-[#475569]">
                  Self-Managed
                </span>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                Lower expense ratio because there is no distributor commission. Best suited if you already have the time, process, and temperament to research, rebalance, and stay disciplined alone.
              </p>
              <div className="flex items-start gap-2 text-xs text-[#475569]">
                <Info className="size-4 text-[#0F2942] shrink-0 mt-0.5" />
                <span>We believe you should always know what you pay for—and choose with complete clarity.</span>
              </div>
            </div>
          </div>
        </div>

        <ConversionNudge
          eyebrow="After the fee conversation"
          title="The first conversation stays free, with no obligation to invest"
          body="You have seen how a Regular plan pays for guidance, and how a Direct plan leaves the work with you. A 15-minute second opinion is a fit check: overlap, the goal gap, and which path suits how your family actually decides."
          primaryLabel="Book Free 15-Min Second Opinion"
          onPrimary={onBook}
          whatsappSource="how_paid_nudge_whatsapp"
          whatsappMessage="Hello Shah Financial, I read How We're Paid and would like a Free 15-Min Portfolio Second Opinion. Source: How We're Paid."
        />

        {/* Verified Google Reviews */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#85611F]">
                Client Voices
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
                Verified Google Reviews
              </h2>
            </div>
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#E2E8E4] bg-[#FBF7EE] px-4 py-2.5">
              <span className="inline-flex items-center gap-0.5 text-[#85611F]">
                <Star className="size-4 fill-[#B48A3E]" />
                <Star className="size-4 fill-[#B48A3E]" />
                <Star className="size-4 fill-[#B48A3E]" />
                <Star className="size-4 fill-[#B48A3E]" />
                <Star className="size-4 fill-[#B48A3E]" />
              </span>
              <span className="text-sm font-bold text-[#0F2942]">{GOOGLE_REVIEWS.summaryLabel}</span>
              <span className="text-xs text-[#475569]">· {GOOGLE_REVIEWS.countLabel}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GOOGLE_REVIEWS.items.map((rev) => (
              <div
                key={rev.author}
                className="sf-lift rounded-2xl border border-white bg-white p-6 flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-0.5 text-[#85611F]">
                    {Array.from({ length: rev.stars }).map((_, idx) => (
                      <Star key={idx} className="size-3.5 fill-[#B48A3E]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E2E8E4] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F2942]">{rev.author}</span>
                  <span className="text-[#64748B]">Posted on Google</span>
                </div>
              </div>
            ))}
          </div>

          <ConversionNudge
            eyebrow="From families who already called"
            title="An unreviewed portfolio can wait another year — quietly"
            body={GOOGLE_REVIEWS.countLabel + ". They describe a team that answers. If funds, nominations, or SIPs have not been looked at together this year, 15 minutes is the calm place to start."}
            primaryLabel="Book Free 15-Min Second Opinion"
            onPrimary={onBook}
            whatsappSource="reviews_nudge_whatsapp"
            whatsappMessage="Hello Shah Financial, I read your Google reviews and would like a Free 15-Min Portfolio Second Opinion. Source: Google Reviews."
            showCall
            callSource="reviews_nudge_call"
          />
        </div>
      </div>
    </section>
  );
}
