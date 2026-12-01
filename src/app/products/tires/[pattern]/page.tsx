import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import TireCard from "@/components/tire-card";
import { BuyButtons, SizePicker, SpecTable, StickyBar, TireSelection } from "@/components/tire-detail";
import WheelDiagram from "@/components/wheel-diagram";
import { tireDetails, type Wheel } from "@/data/tire-details";
import { DEALER_LINE, getPattern, patterns, roads, sizeList, type TirePattern } from "@/data/tires";

export function generateStaticParams() {
  return patterns.map((p) => ({ pattern: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pattern: string }> }): Promise<Metadata> {
  const { pattern } = await params;
  const p = getPattern(pattern);
  if (!p) return { title: "Tire not found | Global Plus Business Group" };
  const title = `EFFIPLUS ${p.name} truck tire | Global Plus Business Group`;
  const description = `EFFIPLUS ${p.name}, ${roads[p.road].label.toLowerCase()} truck and bus tire. Sizes: ${sizeList(p).join(", ")}. Supplied in Ethiopia by Global Plus, exclusive official dealer.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/tires/${p.slug}` },
    openGraph: { title, description, url: `/products/tires/${p.slug}`, images: p.image ? [p.image] : undefined },
  };
}

const positions: Record<Wheel, { label: string; note: string }> = {
  all: { label: "All positions", note: "Can be fitted on steer, drive and trailer axles." },
  steer: { label: "Steer", note: "For the front, steering axle." },
  drive: { label: "Drive", note: "For the driven axles that put power to the road." },
  trailer: { label: "Trailer", note: "For trailer axles." },
};

/* Tires that share a size come first, then ones for the same road and wheel position. */
function similarTires(p: TirePattern) {
  const sizes = sizeList(p);
  const wheels = tireDetails[p.slug]?.wheels ?? [];
  return patterns
    .filter((x) => x.slug !== p.slug)
    .map((x) => {
      const shared = sizeList(x).filter((s) => sizes.includes(s));
      const sameRoad = x.road === p.road;
      const sameWheel = (tireDetails[x.slug]?.wheels ?? []).some((w) => wheels.includes(w));
      return { tire: x, shared: shared.length, score: (sameRoad ? 100 : 0) + shared.length * 10 + (sameWheel ? 5 : 0) };
    })
    .sort((a, b) => Number(b.shared > 0) - Number(a.shared > 0) || b.score - a.score)
    .slice(0, 3);
}

export default async function PatternPage({ params }: { params: Promise<{ pattern: string }> }) {
  const { pattern } = await params;
  const p = getPattern(pattern);
  if (!p) notFound();

  const road = roads[p.road];
  const detail = tireDetails[p.slug];
  const wheels = detail?.wheels ?? [];
  const wheelLabel = wheels.map((w) => positions[w].label).join(" and ");
  const sizes = sizeList(p);
  const types = Array.from(new Set(p.sizes.map((s) => (s.type === "TL" ? "Tubeless" : "Tube type"))));
  const similar = similarTires(p);
  const allShareASize = similar.every((s) => s.shared > 0);

  return (
    <main className="prPage pd">
      <SiteHeader />

      <TireSelection name={p.name} sizes={p.sizes}>
        {/* Hero: what it is, which size, how to order */}
        <section className="pdHero">
          <div className="pdShell">
            <nav className="pdCrumbs" aria-label="Breadcrumb">
              <Link href="/products">Products</Link>
              <span aria-hidden="true">/</span>
              <Link href="/products/tires">Truck and bus tires</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{p.name}</span>
            </nav>
            <div className="pdHeroGrid">
              <div className="pdHeroCopy">
                <p className="pdEyebrow">
                  EFFIPLUS <span className={`pdRoad pdRoad-${p.road}`}>{road.label}</span>
                  {wheelLabel ? <span className="pdRoad pdRoad-wheel">{wheelLabel}</span> : null}
                </p>
                <h1>{p.name}</h1>
                <p className="pdLead">{road.use}</p>
                <SizePicker />
                <BuyButtons />
                <p className="pdDealer">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 2l6.5 2.5v5c0 4-2.700 7-6.500 8.500-3.800-1.500-6.500-4.500-6.500-8.500v-5z" />
                    <path d="M7 10l2.200 2.200L13.300 8" />
                  </svg>
                  {DEALER_LINE}. Covered by the EFFIPLUS warranty policy.
                </p>
              </div>

              <div className="pdHeroArt">
                {p.image ? (
                  <Image src={p.image} alt={`EFFIPLUS ${p.name} truck tire`} width={760} height={760} priority sizes="(max-width: 900px) 80vw, 540px" />
                ) : (
                  <p className="pdNoPhoto">Product photo coming soon.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Right application */}
        <section className="pdSection pdTint" aria-labelledby="pd-fit">
          <div className="pdShell">
            <header className="pdHead">
              <h2 id="pd-fit">Is it right for your truck?</h2>
              <p>Match the road you drive and the axle you are replacing.</p>
            </header>
            <div className={wheels.length ? "pdFit" : "pdFit pdFitSolo"}>
              {wheels.length ? (
                <article className="pdFitCard pdFitWheel">
                  <p className="pdFitLabel">Wheel position</p>
                  <h3>{wheelLabel}</h3>
                  <WheelDiagram wheels={wheels} label={wheelLabel} />
                  <p>{wheels.map((w) => positions[w].note).join(" ")}</p>
                </article>
              ) : null}
              <article className="pdFitCard">
                <p className="pdFitLabel">Road type</p>
                <h3>{road.label}</h3>
                <ul className="pdRoadScale" aria-hidden="true">
                  {(["on", "mix", "off"] as const).map((r) => (
                    <li key={r} className={r === p.road ? "isActive" : undefined}>
                      {roads[r].label}
                    </li>
                  ))}
                </ul>
                <p>{road.use}</p>
              </article>
              <article className="pdFitCard">
                <p className="pdFitLabel">At a glance</p>
                <dl>
                  <div>
                    <dt>{sizes.length === 1 ? "Size" : "Sizes"}</dt>
                    <dd>{sizes.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Construction</dt>
                    <dd>{types.join(" and ")}</dd>
                  </div>
                  <div>
                    <dt>Single load</dt>
                    <dd>up to {Math.max(...p.sizes.map((s) => s.single)).toLocaleString("en-US")} kg</dd>
                  </div>
                  <div>
                    <dt>Tread depth</dt>
                    <dd>up to {Math.max(...p.sizes.map((s) => Number(s.tread)))} mm</dd>
                  </div>
                </dl>
              </article>
            </div>
          </div>
        </section>

        {/* Features */}
        {detail?.features.length ? (
          <section className="pdSection" aria-labelledby="pd-features">
            <div className="pdShell">
              <header className="pdHead">
                <h2 id="pd-features">Why choose the {p.name}</h2>
              </header>
              <ul className="pdFeatures" data-count={detail.features.length}>
                {detail.features.map((f, i) => (
                  <li key={f.title}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* Specifications */}
        <section className="pdSection pdSpecSection" id="specifications" aria-labelledby="pd-specs">
          <div className="pdShell">
            <header className="pdHead">
              <h2 id="pd-specs">Specifications</h2>
              <p>{p.sizes.length > 1 ? "Select a size to use it in your quote." : "Technical data for this tire."}</p>
            </header>
            <SpecTable />
            <p className="pdFine">Specifications follow the EFFIPLUS TBR catalogue 2026 and may change. We confirm them on your quotation.</p>
          </div>
        </section>

        {/* Order strip */}
        <section className="pdCta" aria-labelledby="pd-order">
          <div className="pdShell pdCtaRow">
            <div>
              <h2 id="pd-order">Ready to order the {p.name}?</h2>
              <p>Tell us the size, quantity and delivery location. We will confirm availability and price.</p>
            </div>
            <BuyButtons light />
          </div>
        </section>

        <StickyBar />
      </TireSelection>

      {/* Similar tires */}
      <section className="pdSection" aria-labelledby="pd-similar">
        <div className="pdShell">
          <header className="pdHead pdHeadRow">
            <h2 id="pd-similar">{allShareASize ? "Also available in your size" : "Similar tires"}</h2>
            <Link className="pdLink" href="/products/tires">
              See the full range
            </Link>
          </header>
          <ul className="pdRelated">
            {similar.map(({ tire }) => (
              <li key={tire.slug}>
                <TireCard pattern={tire} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
