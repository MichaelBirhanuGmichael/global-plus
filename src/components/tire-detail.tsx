"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import WhatsAppIcon from "@/components/whatsapp-icon";
import { PHONE_TEL, WHATSAPP_NUMBER } from "@/data/site";
import type { TireSize } from "@/data/tires";

/*
 * The chosen size is shared across the tire page: the picker at the top, the specification table,
 * the quote and WhatsApp buttons and the phone bar all follow it.
 */
type Selection = { name: string; sizes: TireSize[]; index: number; select: (i: number) => void };

const SelectionContext = createContext<Selection | null>(null);

function useSelection() {
  const value = useContext(SelectionContext);
  if (!value) throw new Error("Tire selection components must sit inside <TireSelection>");
  return value;
}

export function TireSelection({ name, sizes, children }: { name: string; sizes: TireSize[]; children: ReactNode }) {
  const [index, select] = useState(0);
  return <SelectionContext.Provider value={{ name, sizes, index, select }}>{children}</SelectionContext.Provider>;
}

const quoteHref = (name: string, s: TireSize) => `/contact?product=${encodeURIComponent(`EFFIPLUS ${name} ${s.size} ${s.pr}`)}`;

const whatsAppHref = (name: string, s: TireSize) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Global Plus, I would like a quote for the EFFIPLUS ${name}, size ${s.size} ${s.pr}.\n\nQuantity: \nDelivery location: `)}`;

export function SizePicker() {
  const { sizes, index, select } = useSelection();
  const one = sizes.length === 1;

  return (
    <div className="pdPick">
      <p className="pdPickLabel" id="pd-pick">
        {one ? "Available size" : "Choose your size"}
      </p>
      <div className="pdChips" role="group" aria-labelledby="pd-pick">
        {sizes.map((s, i) => (
          <button key={`${s.size}-${s.pr}`} type="button" aria-pressed={i === index} onClick={() => select(i)}>
            <b>{s.size}</b>
            <small>{s.pr}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export function BuyButtons({ light = false }: { light?: boolean }) {
  const { name, sizes, index } = useSelection();
  const s = sizes[index];

  return (
    <div className="pdActions">
      <Link className={light ? "pdBtn pdBtnGold" : "pdBtn"} href={quoteHref(name, s)}>
        Request a quote
      </Link>
      <a className="pdBtn pdBtnWa" href={whatsAppHref(name, s)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        Ask on WhatsApp
      </a>
      {light ? (
        <a className="pdBtnGhost pdBtnGhostLight" href={`tel:${PHONE_TEL}`}>
          Call us
        </a>
      ) : null}
    </div>
  );
}

/* Load index letters and the top speed each one stands for, in km/h. */
const speeds: Record<string, number> = { B: 50, E: 70, F: 80, J: 100, K: 110, L: 120, M: 130 };

export function SpecTable() {
  const { name, sizes, index, select } = useSelection();
  const kg = (n: number) => n.toLocaleString("en-US");
  const current = sizes[index];
  const letter = current.li.slice(-1);
  const speed = speeds[letter];

  return (
    <>
      {sizes.length > 1 ? (
        <div className="pdChips pdSpecPick" role="group" aria-label="Show specifications for a size">
          {sizes.map((s, i) => (
            <button key={`${s.size}-${s.pr}`} type="button" aria-pressed={i === index} onClick={() => select(i)}>
              <b>{s.size}</b>
              <small>{s.pr}</small>
            </button>
          ))}
        </div>
      ) : null}
      <div className="pdTableWrap">
        <table className="pdTable">
          <thead>
            <tr>
              <th scope="col">Size</th>
              <th scope="col">Ply rating</th>
              <th scope="col">Load / speed</th>
              <th scope="col">Tread depth</th>
              <th scope="col">Single load</th>
              <th scope="col">Dual load</th>
              <th scope="col">Pressure</th>
              <th scope="col">Type</th>
              <th scope="col">
                <span className="pdSrOnly">Quote</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((s, i) => (
              <tr key={`${s.size}-${s.pr}`} className={i === index ? "isActive" : undefined} onClick={() => select(i)}>
                <th scope="row">
                  <button type="button" aria-pressed={i === index} onClick={() => select(i)}>
                    {s.size}
                  </button>
                </th>
                <td data-label="Ply rating">{s.pr}</td>
                <td data-label="Load / speed">{s.li}</td>
                <td data-label="Tread depth">{s.tread} mm</td>
                <td data-label="Single load">{kg(s.single)} kg</td>
                <td data-label="Dual load">{kg(s.dual)} kg</td>
                <td data-label="Pressure">
                  <span>
                    {s.bar} bar <small>{Math.round(Number(s.bar) * 100)} kPa</small>
                  </span>
                </td>
                <td data-label="Type">{s.type === "TL" ? "Tubeless" : "Tube type"}</td>
                <td className="pdTableAction">
                  <Link href={quoteHref(name, s)} aria-label={`Request a quote for ${s.size} ${s.pr}`}>
                    Quote
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="pdKey" aria-live="polite">
        <b>Reading {current.li}:</b> the numbers are the load index{current.li.includes("/") ? " for single and dual fitment" : ""}
        {speed ? `, and ${letter} is the speed symbol, rated up to ${speed} km/h` : `, and ${letter} is the speed symbol`}.
      </p>
    </>
  );
}

/* Phones only: once the buttons at the top have scrolled away, the two ways to order stay within reach. */
export function StickyBar() {
  const { name, sizes, index } = useSelection();
  const s = sizes[index];
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const top = document.querySelector(".pdHero .pdActions");
    if (!top) return;
    const watch = new IntersectionObserver(([e]) => setShown(!e.isIntersecting && e.boundingClientRect.top < 0));
    watch.observe(top);
    return () => watch.disconnect();
  }, []);

  return (
    <div className={shown ? "pdSticky isShown" : "pdSticky"}>
      <p>
        <b>{s.size}</b>
        <span>{s.pr}</span>
      </p>
      <a className="pdBtn pdBtnWa" href={whatsAppHref(name, s)} target="_blank" rel="noopener noreferrer" aria-label="Ask on WhatsApp">
        <WhatsAppIcon size={26} />
      </a>
      <Link className="pdBtn pdBtnGold" href={quoteHref(name, s)}>
        Get a quote
      </Link>
    </div>
  );
}
