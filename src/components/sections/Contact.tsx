import { FormEvent, useState } from "react";
import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";

interface AvailabilityInfo {
  title: string;
  status_label: string;
  status_value: string;
  location_label: string;
  location_value: string;
  response_label: string;
  response_value: string;
  highlights: string[];
}

const Contact = () => {
  const { t } = useTranslation();
  const availability = t("contact.availability", {
    returnObjects: true,
  }) as AvailabilityInfo;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name || "a potential collaborator"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name || "-"}`,
        `Email: ${email || "-"}`,
        "",
        "Message:",
        message || "-",
      ].join("\n"),
    );

    window.location.href = `mailto:raghavkhandelwal151@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="bg-[#f7f1de] px-4 py-10 dark:bg-[#666666] md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-xl font-medium uppercase tracking-widest dark:text-white">
          {t("contact.title")}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-body/80 dark:text-white/85">
          {t("contact.intro")}
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-sm border border-black/10 bg-white p-6 shadow-card dark:border-white/10 dark:bg-[#5a5a5a]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
              Contact Form
            </p>

            <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
              <label className="grid gap-2">
                <span className="text-sm font-medium dark:text-white">
                  {t("contact.form.name_label")}
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t("contact.form.name_placeholder")}
                  className="rounded-sm border border-black/10 bg-[#fbf7eb] px-4 py-3 text-sm outline-none transition focus:border-[#AE944F] dark:border-white/10 dark:bg-[#666666] dark:text-white"
                  required
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-medium dark:text-white">
                  {t("contact.form.email_label")}
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t("contact.form.email_placeholder")}
                  className="rounded-sm border border-black/10 bg-[#fbf7eb] px-4 py-3 text-sm outline-none transition focus:border-[#AE944F] dark:border-white/10 dark:bg-[#666666] dark:text-white"
                  required
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-medium dark:text-white">
                  {t("contact.form.message_label")}
                </span>
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={t("contact.form.message_placeholder")}
                  className="min-h-[180px] rounded-sm border border-black/10 bg-[#fbf7eb] px-4 py-3 text-sm outline-none transition focus:border-[#AE944F] dark:border-white/10 dark:bg-[#666666] dark:text-white"
                  required
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#353239] px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] dark:bg-white dark:text-[#353239]"
              >
                {t("contact.form.submit_label")}
                <Icon icon="mdi:email-fast-outline" width={18} />
              </button>
            </form>
          </div>

          <aside className="rounded-sm border border-black/10 bg-white p-6 shadow-card dark:border-white/10 dark:bg-[#5a5a5a]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
              {availability.title}
            </p>

            <div className="mt-5 grid gap-4">
              <div className="rounded-sm border border-black/10 bg-[#fbf7eb] p-4 dark:border-white/10 dark:bg-[#666666]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AE944F] dark:text-[#e9d5a1]">
                  {availability.status_label}
                </p>
                <p className="mt-2 text-sm font-semibold dark:text-white">
                  {availability.status_value}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-sm border border-black/10 bg-[#fbf7eb] p-4 dark:border-white/10 dark:bg-[#666666]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AE944F] dark:text-[#e9d5a1]">
                    {availability.location_label}
                  </p>
                  <p className="mt-2 text-sm dark:text-white">
                    {availability.location_value}
                  </p>
                </div>

                <div className="rounded-sm border border-black/10 bg-[#fbf7eb] p-4 dark:border-white/10 dark:bg-[#666666]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AE944F] dark:text-[#e9d5a1]">
                    {availability.response_label}
                  </p>
                  <p className="mt-2 text-sm dark:text-white">
                    {availability.response_value}
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                {availability.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-sm border border-black/10 bg-[#fbf7eb] px-4 py-3 dark:border-white/10 dark:bg-[#666666]"
                  >
                    <Icon
                      icon="mdi:check-circle-outline"
                      width={18}
                      className="mt-0.5 text-[#AE944F] dark:text-[#e9d5a1]"
                    />
                    <p className="text-sm leading-6 dark:text-white/90">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Contact;
