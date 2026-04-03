import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";

interface HighlightCard {
  title: string;
  metric: string;
  description: string;
  icon: string;
}

const Highlights = () => {
  const { t } = useTranslation();
  const cards = t("professional_highlights.cards", {
    returnObjects: true,
  }) as HighlightCard[];

  return (
    <section className="bg-[#f7f1de] px-4 py-12 dark:bg-[#666666] md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-xl font-medium uppercase tracking-widest dark:text-white">
          {t("professional_highlights.title")}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-sm border border-black/10 bg-white p-6 shadow-card dark:border-white/10 dark:bg-[#5a5a5a]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                    {card.metric}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold dark:text-white">
                    {card.title}
                  </h3>
                </div>
                <div className="rounded-full bg-yellow/70 p-3 text-gray-dark dark:bg-[#7d7d7d] dark:text-white">
                  <Icon icon={card.icon} width={22} />
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-body/80 dark:text-white/90">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
