import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";

interface EducationInfo {
  degree: string;
  school: string;
  score: string;
}

const AboutMe = () => {
  const { t } = useTranslation();
  const focusAreas = t("about_me.focus_areas", {
    returnObjects: true,
  }) as string[];
  const highlights = t("about_me.highlights", {
    returnObjects: true,
  }) as string[];
  const education = t("about_me.education", {
    returnObjects: true,
  }) as EducationInfo;

  return (
    <section className="py-8 dark:bg-[#7f7f7f] md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-xl font-medium uppercase tracking-widest dark:text-white">
          {t("about_me.title")}
        </h2>

        <div className="mt-10 flex flex-col items-start gap-10 md:flex-row">
          <div className="w-full text-center md:w-[32%]">
            <div className="inline-block rounded-sm bg-white p-5 pb-6 shadow-card dark:bg-[#666666]">
              <img
                src={`images/${t("about_me.image")}`}
                alt="Profile"
                className="mx-auto w-[220px] rounded-sm object-cover"
              />

              <div className="mt-4 flex justify-center gap-4">
                {t("about_me.tech_stacks", { returnObjects: true }).map(
                  (tech: string) => (
                    <Icon key={tech} icon={tech} style={{ fontSize: 42 }} />
                  ),
                )}
              </div>
            </div>

            <div className="mt-5 rounded-sm border border-black/10 bg-[#f7f1de] p-5 text-left shadow-card dark:border-white/10 dark:bg-[#666666] dark:text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                Education
              </p>
              <h3 className="mt-3 text-base font-semibold">{education.degree}</h3>
              <p className="mt-2 text-sm leading-6">{education.school}</p>
              <p className="mt-2 text-sm font-medium">{education.score}</p>
            </div>
          </div>

          <div className="w-full md:w-[68%]">
            <div className="overflow-hidden rounded-sm border border-black/10 bg-white shadow-card dark:border-white/10 dark:bg-[#666666]">
              <div className="flex items-center gap-3 border-b border-black/10 bg-black/5 px-4 py-3 dark:border-white/10 dark:bg-black/10">
                <Icon icon="emojione:red-circle" width={10} />
                <Icon icon="twemoji:yellow-circle" width={10} />
                <Icon icon="twemoji:green-circle" width={10} />
                <span className="ml-2 text-xs uppercase tracking-[0.3em] text-gray-dark/60 dark:text-white/60">
                  Profile
                </span>
              </div>

              <div className="p-5 md:p-7">
                <span className="text-xl font-medium dark:text-white">
                  {t("about_me.greeting")} :)
                </span>
                <p className="mt-4 text-sm leading-8 text-body/90 dark:text-white/90 md:text-base">
                  {t("about_me.content")}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                    Focus Areas
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full bg-yellow px-4 py-2 text-sm font-medium text-gray-dark dark:bg-[#7a7a7a] dark:text-white"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                    What I Bring
                  </p>
                  <div className="mt-4 grid gap-3">
                    {highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-sm border border-black/10 bg-[#fbf7eb] px-4 py-3 dark:border-white/10 dark:bg-[#5a5a5a]"
                      >
                        <Icon
                          icon="mdi:check-decagram-outline"
                          width={20}
                          className="mt-0.5 text-[#AE944F] dark:text-[#e9d5a1]"
                        />
                        <p className="text-sm leading-6 dark:text-white/90">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
