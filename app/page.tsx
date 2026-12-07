import { Check, Plus, X } from "lucide-react";
import Nav from "./components/Nav";
import Logo from "./components/Logo";
import SignupForm from "./components/SignupForm";
import { compare, faqs, reviews } from "./data";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const footerLinks = [
  { heading: "Produkto", links: ["Listahan ng utang", "Benta araw-araw", "Stock alert", "Offline mode"] },
  { heading: "Tulong", links: ["Paano magsimula", "Makipag-ugnayan"] },
  { heading: "SariTally", links: ["Tungkol sa amin", "Mga tuntunin", "Privacy"] },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Nav />

      {/* Hero: the sign every tindahan has, answered */}
      <section className="flex flex-col lg:min-h-[calc(100svh-4.25rem)]">
        <div id="start" className="mx-auto flex w-full max-w-6xl flex-1 scroll-mt-24 flex-col justify-center px-6 pb-14 pt-14 sm:pt-20 lg:py-14">
          <p className="settle text-2xl font-bold tracking-tight text-faint sm:text-4xl">
            <span className="relative inline-block">
              Bawal ang utang.
              <span aria-hidden className="strike absolute inset-x-[-4px] top-[54%] h-[0.12em] rounded-full bg-utang" />
            </span>
            <span className="sr-only"> (hindi na)</span>
          </p>
          <h1 className="settle mt-3 max-w-5xl text-[3rem] font-extrabold leading-[1] tracking-[-0.035em] text-balance text-ink sm:text-7xl lg:text-[6rem] lg:tracking-[-0.04em]" style={d(80)}>
            Pwede ang utang, basta <span className="text-leaf">nakalista.</span>
          </h1>
          <p className="settle mt-7 max-w-xl text-lg leading-relaxed text-body sm:text-xl" style={d(160)}>
            Nasa phone mo na ang listahan ng utang, benta ngayong araw, at
            bilang ng stock.
          </p>
          <div className="settle mt-9" style={d(240)}>
            <SignupForm />
          </div>
        </div>

      </section>

      {/* Notebook vs SariTally: a real table, because it is one */}
      <section id="compare" className="scroll-mt-20 bg-wash">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance text-ink sm:text-[2.6rem] sm:leading-[1.1]">
            Mga tanong na hindi agad masasagot ng notebook
          </h2>
          <p className="mt-4 max-w-xl text-body">
            Mura ang papel at hindi nauubusan ng baterya. Pero mabagal ito
            kapag may kailangan kang malaman agad.
          </p>

          <div className="mt-12">
            <table className="w-full border-y border-ink/15 text-left">
              <thead className="hidden md:table-header-group">
                <tr className="border-b border-ink/15 text-sm">
                  <th scope="col" className="w-[30%] py-4 pr-6 font-semibold text-faint">Kapag kailangan mong malaman</th>
                  <th scope="col" className="w-[35%] px-6 py-4 font-semibold text-faint">Sa notebook</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-leaf">Sa SariTally</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row.q} className="grid grid-cols-1 gap-2 border-b border-ink/10 py-5 last:border-b-0 md:table-row md:p-0">
                    <th scope="row" className="font-semibold text-ink md:py-5 md:pr-6 md:align-top">
                      {row.q}
                    </th>
                    <td className="flex gap-2.5 text-body md:table-cell md:px-6 md:py-5 md:align-top">
                      <X size={16} className="mt-1 shrink-0 text-faint md:hidden" aria-hidden />
                      <span className="sr-only md:hidden">Notebook: </span>
                      {row.notebook}
                    </td>
                    <td className="flex gap-2.5 text-ink md:table-cell md:px-6 md:py-5 md:align-top">
                      <Check size={16} className="mt-1 shrink-0 text-leaf md:hidden" aria-hidden />
                      <span className="sr-only md:hidden">SariTally: </span>
                      {row.app}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Built for the counter: plain statements */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance text-ink sm:text-[2.6rem] sm:leading-[1.1]">
            Ginawa para sa tindahan, sa pagitan ng mga suki
          </h2>
          <p className="max-w-md text-body lg:justify-self-end">
            Isang kamay sa sukli, isang kamay sa phone. Isa o dalawang pindot
            lang ang bawat karaniwang gawain.
          </p>
        </div>
        <dl className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "Utang sa dalawang pindot",
              d: "Pindutin ang pangalan ng suki, pindutin ang halaga. Kusang naka-save ang oras, kaya hindi mo na kailangang isulat ang petsa.",
            },
            {
              t: "Kusang nagto-total ang benta",
              d: "Ilista ang benta habang nangyayari, o ilagay ang kabuuan pagkasara. Alinman, alam mo ang kinita mo nang walang calculator.",
            },
            {
              t: "Paalala bago maubos",
              d: "Magtakda ng bilang para sa bawat paninda. Kapag 10 sachet na lang ang Kopiko, malalaman mo bago pa may suking maghanap at umuwing walang dala.",
            },
            {
              t: "Walang signal? Walang problema",
              d: "Nagkakaroon ng brownout at mahinang signal. Tuloy lang ang paglista offline; magsi-sync ito pagbalik ng signal.",
            },
          ].map((x) => (
            <div key={x.t} className="rounded-3xl border border-line bg-white p-7">
              <dt className="text-lg font-semibold leading-snug text-ink">{x.t}</dt>
              <dd className="mt-3 leading-relaxed text-body">{x.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Pricing: dark band */}
      <section id="pricing" className="scroll-mt-20 bg-ink text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]">
              Libre para sa isang tindahan. Walang kontrata, walang nakatagong bayad.
            </h2>
            <p className="mt-3 text-sm text-white/70 lg:col-span-2 lg:row-start-2">Halimbawang presyo pa lang, hindi pa pinal.</p>
            <p className="max-w-md leading-relaxed text-white/70">
              Kasama na ang lahat ng nasa page na ito: listahan ng utang,
              benta, stock alert, at offline mode.
            </p>
          </div>
          <dl className="mt-14 grid grid-cols-1 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: "₱0 kada buwan", n: "Utang, benta, at stock, kasama lahat." },
              { v: "Naka-sync sa account mo", n: "Magpalit ng phone nang hindi nawawala ang listahan." },
              { v: "Mga 2 minuto", n: "Mula pag-sign up hanggang sa unang utang na ilista mo." },
              { v: "Gumagana offline", n: "Maglista kahit walang signal; magsi-sync pagbalik nito." },
            ].map((x) => (
              <div key={x.v} className="border-b border-white/15 py-6 pr-6 lg:border-b-0">
                <dt className="num text-lg font-semibold text-white">{x.v}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/65">{x.n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-[2.6rem]">Mula sa mga may-ari ng tindahan</h2>
        <p className="mt-3 text-sm text-body">Mga halimbawang review lamang.</p>
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <figure>
            <blockquote className="text-2xl font-medium leading-snug tracking-tight text-balance text-ink sm:text-[2rem]">
              &ldquo;{reviews[0].quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="font-semibold text-ink">{reviews[0].name}</span>
              <span className="text-faint"> · {reviews[0].store}</span>
            </figcaption>
          </figure>
          <div className="space-y-10 lg:border-l lg:border-line lg:pl-10">
            {reviews.slice(1).map((r) => (
              <figure key={r.name}>
                <blockquote className="text-lg leading-relaxed text-body">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm">
                  <span className="font-semibold text-ink">{r.name}</span>
                  <span className="text-faint"> · {r.store}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-balance text-ink sm:text-[2.6rem] sm:leading-[1.1]">
              Mga tanong ng mga may-ari ng tindahan
            </h2>
            <p className="mt-4 text-body">
              May iba ka pang tanong? Mag-message ka sa amin at sasagutin ka namin.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus size={18} className="shrink-0 text-faint transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-5 leading-relaxed text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="px-3 pb-3 sm:px-6 sm:pb-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-10 rounded-[28px] bg-leaf px-8 py-14 text-white sm:px-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="max-w-xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl">
              Isara na ang notebook ngayong gabi.
            </h2>
            <p className="mt-5 max-w-md text-white/80">
              Idagdag ang mga suki mo at ang utang nila bago matulog. Bukas
              ng umaga, ilista ang unang utang sa dalawang pindot.
            </p>
          </div>
          <SignupForm dark />
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-faint">
              Utang, benta, at stock ng sari-sari store, sa phone na meron ka
              na.
            </p>
          </div>
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <p className="text-sm font-semibold text-ink">{col.heading}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-body hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 border-t border-line pt-6 text-xs text-faint">
          © 2026 SariTally. Ang mga presyo ay nasa piso. Halimbawa lamang ang mga pangalan at numero sa page na ito.
        </p>
      </footer>
    </div>
  );
}
