import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";

interface SkillItem {
  name: string;
  class: string;
  level: string;
}

interface SkillCategory {
  title: string;
  items: SkillItem[];
}

interface AiTool {
  name: string;
  icon: string;
  description: string;
}

const Skills = () => {
  const { t } = useTranslation();
  const categories = t("skills.categories", {
    returnObjects: true,
  }) as SkillCategory[];
  const specialties = t("skills.specialties", {
    returnObjects: true,
  }) as string[];
  const aiTools = t("skills.ai_tools", {
    returnObjects: true,
  }) as AiTool[];

  return (
    <section className="bg-[#1f1f1f] px-4 py-10 pb-20 md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-xl font-medium uppercase tracking-widest text-white">
          {t("skills.title")}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-white/75">
          {t("skills.intro")}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {specialties.map((specialty) => (
            <span
              key={specialty}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e9d5a1]"
            >
              {specialty}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              className="rounded-sm border border-white/10 bg-[#2A2929] p-5 shadow-card"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#e9d5a1]">
                {category.title}
              </h3>

              <div className="mt-5 grid gap-4">
                {category.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 text-white">
                        <Icon icon={skill.class} width={22} />
                        <p className="text-sm font-medium">{skill.name}</p>
                      </div>
                      <span className="text-xs font-semibold text-white/60">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#e9d5a1]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-sm border border-white/10 bg-[#2A2929] p-6 shadow-card">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#e9d5a1]">
                {t("skills.ai_tools_title")}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/75">
                {t("skills.ai_tools_intro")}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {aiTools.map((tool) => (
              <article
                key={tool.name}
                className="rounded-sm border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center gap-3 text-white">
                  <div className="rounded-full bg-[#e9d5a1] p-2 text-[#1f1f1f]">
                    <Icon icon={tool.icon} width={18} />
                  </div>
                  <h4 className="text-sm font-semibold">{tool.name}</h4>
                </div>

                <p className="mt-4 text-sm leading-6 text-white/75">
                  {tool.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
