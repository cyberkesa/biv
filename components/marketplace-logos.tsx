import Image from "next/image";

export type Marketplace = {
  id: string;
  label: string;
  src: string;
  width: number;
  height: number;
};

export const MARKETPLACES: Marketplace[] = [
  {
    id: "wb",
    label: "Wildberries",
    src: "/marketplaces/wildberries.png",
    width: 160,
    height: 24,
  },
  {
    id: "ozon",
    label: "Ozon",
    src: "/marketplaces/ozon.png",
    width: 112,
    height: 24,
  },
  {
    id: "ym",
    label: "Яндекс Маркет",
    src: "/marketplaces/yandex-market.png",
    width: 162,
    height: 24,
  },
  {
    id: "avito",
    label: "Авито",
    src: "/marketplaces/avito.png",
    width: 113,
    height: 24,
  },
  {
    id: "mvideo",
    label: "М.Видео",
    src: "/marketplaces/mvideo.png",
    width: 160,
    height: 24,
  },
];

export function MarketplaceTrustBar() {
  return (
    <ul className="mx-auto grid max-w-4xl grid-cols-2 items-center gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-3 lg:gap-x-5 xl:grid-cols-5">
      {MARKETPLACES.map((mp) => (
        <li key={mp.id} className="flex justify-center">
          <div className="group flex h-14 w-full max-w-full items-center justify-center rounded-2xl px-3 py-2 transition-all duration-300 hover:bg-gold-muted/40 sm:max-w-marketplace">
            <Image
              src={mp.src}
              alt={mp.label}
              width={mp.width}
              height={mp.height}
              className="h-6 w-auto max-w-full object-contain opacity-70 transition-all duration-300 group-hover:opacity-100 marketplace-logo-glow dark:opacity-40 sm:h-7"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
