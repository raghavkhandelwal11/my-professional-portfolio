import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";

interface ExperienceItem {
  company: string;
  title: string;
  years: string;
  mainTech: string;
  mainTechIcon: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

interface Certification {
  name: string;
  issuer: string;
  icon: string;
}

interface BadgeProps {
  text: string;
}

const Badge = ({ text }: BadgeProps) => (
  <span className="rounded-xl bg-yellow px-[8px] py-[4px] text-sm font-medium text-gray-dark dark:bg-[#919191] dark:text-white">
    {text}
  </span>
);

const Experience = () => {
  const { t } = useTranslation();
  const experiences = t("experience.experiences", {
    returnObjects: true,
  }) as ExperienceItem[];
  const certifications = t("experience.certifications", {
    returnObjects: true,
  }) as Certification[];

  return (
    <section className="bg-yellow px-4 py-10 pb-20 dark:bg-[#494949] md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 className="pb-10 text-center text-xl font-medium uppercase tracking-widest text-white">
          {t("experience.title")}
        </h2>

        <VerticalTimeline>
          {experiences.map((exp) => (
            <VerticalTimelineElement
              key={exp.title}
              date={exp.years}
              dateClassName="dark:text-white"
              iconClassName="bg-[#AE944F] text-white dark:bg-[#919191]"
              icon={<Icon icon={exp.mainTechIcon} />}
              className="dark:brightness-90 dark:filter"
              contentStyle={{
                boxShadow: "0 8px 18px rgba(0, 0, 0, 0.18)",
              }}
            >
              <Badge text={exp.mainTech} />

              <h3 className="mt-3 text-lg font-bold">{exp.title}</h3>
              <h4 className="text-md font-bold">{exp.company}</h4>
              <p className="mt-3 text-sm leading-7 text-body/80">{exp.summary}</p>

              <div className="mt-4 grid gap-3">
                {exp.achievements.map((achievement) => (
                  <div key={achievement} className="flex items-start gap-3">
                    <Icon
                      icon="mdi:check-circle-outline"
                      width={18}
                      className="mt-1 text-[#AE944F]"
                    />
                    <p className="text-sm leading-6 text-body/80">
                      {achievement}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} text={tech} />
                ))}
              </div>
            </VerticalTimelineElement>
          ))}
          <VerticalTimelineElement
            iconClassName="bg-[#AE944F] text-white dark:bg-[#919191]"
            icon={<Icon icon="eos-icons:hourglass" />}
          />
        </VerticalTimeline>

        <div className="mt-12">
          <h3 className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-white">
            {t("experience.certifications_title")}
          </h3>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {certifications.map((item) => (
              <article
                key={item.name}
                className="rounded-sm border border-white/10 bg-white p-5 shadow-card dark:bg-[#616161]"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-yellow p-3 text-gray-dark dark:bg-[#919191] dark:text-white">
                    <Icon icon={item.icon} width={22} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-dark dark:text-white">
                      {item.name}
                    </h4>
                    <p className="mt-1 text-sm text-body/75 dark:text-white/80">
                      {item.issuer}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
