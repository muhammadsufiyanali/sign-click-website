import Image from "next/image";

type C = { id: string; name: string; logo: string };
export default function ClientMarquee({ clients }: { clients: C[] }) {
  if (!clients.length) return null;
  const row = [...clients, ...clients];
  return (
    <div className="relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee items-center gap-6 hover:[animation-play-state:paused]">
        {row.map((c, k) => (
          <div key={`${c.id}-${k}`} className="grid h-24 w-48 shrink-0 place-items-center rounded-2xl border border-ink/10 bg-white px-6 grayscale transition hover:grayscale-0" title={c.name}>
            {c.logo ? (
              <Image src={c.logo} alt={c.name} width={160} height={64} className="max-h-14 w-auto object-contain" />
            ) : (
              <span className="text-center font-display text-xl font-bold uppercase text-ink/70">{c.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
