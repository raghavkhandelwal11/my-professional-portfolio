import { useContext } from "react";
import Switch from "react-switch";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";
import { TypeAnimation } from "react-type-animation";
import { ThemeContext, ThemeContextInterface } from "@/contexts";

interface SocialLink {
  icon: string;
  url: string;
}

interface ContactItem {
  label: string;
  value: string;
  icon: string;
  url: string;
}

interface QuickFact {
  label: string;
  value: string;
}

const Header = () => {
  const { darkTheme, toggleTheme } = useContext(
    ThemeContext,
  ) as ThemeContextInterface;
  const { t } = useTranslation();

  const socials = t("basic_info.socials", {
    returnObjects: true,
  }) as SocialLink[];
  const contactItems = t("basic_info.contact_items", {
    returnObjects: true,
  }) as ContactItem[];
  const quickFacts = t("basic_info.quick_facts", {
    returnObjects: true,
  }) as QuickFact[];

  return (
    <header className="w-full bg-yellow dark:bg-[#494949]">
      <div className="mx-auto flex min-h-[760px] max-w-6xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="rounded-full border-4 border-white/60 bg-white/25 p-6 shadow-card backdrop-blur-sm dark:border-white/20 dark:bg-[#5a5a5a]">
          <Icon
            className="text-gray-dark dark:text-white"
            icon="la:laptop-code"
            style={{ fontSize: 128 }}
          />
        </div>

        <h1 className="mt-6 text-4xl font-bold text-gray-dark dark:text-white md:text-5xl">
          {t("basic_info.name")}
        </h1>

        <TypeAnimation
          sequence={t("basic_info.titles", { returnObjects: true }).flatMap(
            (title: string) => [title, 1200],
          )}
          wrapper="span"
          speed={50}
          className="text-xl font-medium text-gray-dark dark:text-white md:text-2xl"
          repeat={Infinity}
        />

        <p className="mt-5 max-w-3xl text-sm leading-7 text-gray-dark/90 dark:text-white/90 md:text-base">
          {t("basic_info.hero_summary")}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {contactItems.map((item) => {
            const content = (
              <span className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-gray-dark shadow-card dark:border-white/10 dark:bg-[#5a5a5a] dark:text-white">
                <Icon icon={item.icon} width={18} />
                <span className="text-left">
                  <span className="mr-1 text-xs uppercase tracking-[0.2em] text-[#AE944F] dark:text-[#e9d5a1]">
                    {item.label}
                  </span>
                  {item.value}
                </span>
              </span>
            );

            return item.url ? (
              <a key={item.label} href={item.url}>
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={t("basic_info.cta.primary_url")}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#353239] px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] dark:bg-white dark:text-[#353239]"
          >
            {t("basic_info.cta.primary_label")}
          </a>
          <a
            href={t("basic_info.cta.secondary_url")}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#353239] px-6 py-3 text-sm font-semibold text-[#353239] transition hover:scale-[1.02] dark:border-white dark:text-white"
          >
            {t("basic_info.cta.secondary_label")}
          </a>
          <a
            href={t("basic_info.cta.resume_url")}
            download
            className="rounded-full border border-[#AE944F] bg-white/70 px-6 py-3 text-sm font-semibold text-[#353239] transition hover:scale-[1.02] dark:border-[#e9d5a1] dark:bg-[#5a5a5a] dark:text-white"
          >
            {t("basic_info.cta.resume_label")}
          </a>
        </div>

        <div className="mt-8 grid w-full max-w-4xl gap-4 md:grid-cols-3">
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-sm border border-black/10 bg-white/90 px-5 py-4 shadow-card dark:border-white/10 dark:bg-[#5b5b5b]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                {fact.label}
              </p>
              <p className="mt-2 text-xl font-bold text-gray-dark dark:text-white">
                {fact.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-5">
          {socials.map((social) => (
            <a
              key={social.icon}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white p-3 text-gray-dark shadow-card transition hover:-translate-y-1 dark:bg-[#5a5a5a] dark:text-white"
            >
              <Icon icon={social.icon} width={20} />
            </a>
          ))}
        </div>

        <div className="mt-8">
          <Switch
            checked={darkTheme}
            onChange={toggleTheme}
            offColor="#baaa80"
            onColor="#353535"
            className="react-switch mx-auto"
            width={90}
            height={40}
            uncheckedIcon={
              <Icon
                className="ml-5 h-full text-end text-[25px] text-gray-dark"
                icon="twemoji:owl"
              />
            }
            checkedIcon={
              <Icon
                className="ml-5 h-full text-end text-[25px] text-gray-dark"
                icon="noto-v1:sun-with-face"
              />
            }
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
