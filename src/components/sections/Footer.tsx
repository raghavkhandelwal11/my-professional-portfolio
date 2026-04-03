import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";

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

const Footer = () => {
  const { t } = useTranslation();
  const socials = t("basic_info.socials", {
    returnObjects: true,
  }) as SocialLink[];
  const contactItems = t("basic_info.contact_items", {
    returnObjects: true,
  }) as ContactItem[];

  return (
    <footer className="bg-[#1f1f1f] px-6 py-10 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#e9d5a1]">
        Let&apos;s Build Something Thoughtful
      </p>

      <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-white/75">
        Open to frontend engineering opportunities and product-focused
        collaborations where clean UI, strong architecture, and dependable
        delivery matter.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {contactItems.map((item) => {
          const content = (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/85">
              <Icon icon={item.icon} width={16} className="text-[#e9d5a1]" />
              {item.value}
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

      <div className="mt-8 flex justify-center gap-5">
        {socials.map((social) => (
          <a
            key={social.icon}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white/5 p-3 transition hover:-translate-y-1"
          >
            <Icon icon={social.icon} width="22px" className="text-white" />
          </a>
        ))}
      </div>

      <p className="mt-6 text-xs text-white/50">
        {t("copyright")} {new Date().getFullYear()} • Raghav Khandelwal
      </p>
    </footer>
  );
};

export default Footer;
