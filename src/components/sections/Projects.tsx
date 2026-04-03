import { useState } from "react";
import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";
import { useBoolean } from "@/hooks";
import ProjectDialog from "../dialog/ProjectDialog";
import { ProjectType } from "@/i18n/config";

const Projects = () => {
  const [isOpen, setIsOpen] = useBoolean();
  const [selectedProject, setSelectedProject] = useState<
    ProjectType | undefined
  >();
  const { t } = useTranslation();

  const handleProjectDetails = (project: ProjectType) => {
    setSelectedProject(project);
    setIsOpen.on();
  };

  return (
    <section className="bg-yellow px-4 py-10 dark:bg-[#494949] md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-xl font-medium uppercase tracking-widest text-black dark:text-white">
          {t("projects.title")}
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {t("projects.projects", { returnObjects: true }).map((item) => (
            <button
              type="button"
              className="overflow-hidden rounded-sm bg-white text-left shadow-card transition duration-200 ease-linear hover:-translate-y-1 hover:shadow-card-hover dark:bg-[#6d6d6d]"
              onClick={() => handleProjectDetails(item)}
              key={item.title}
            >
              <div className="bg-[#f7f1de] p-4 dark:bg-[#5f5f5f]">
                <img
                  className="h-[220px] w-full rounded-sm object-contain"
                  src={item.images[0]}
                  alt={item.title}
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-[#696969] px-4 py-1.5 text-sm font-semibold text-white">
                    {item.startDate}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#f0ddb0]">
                    Case Study
                  </span>
                </div>

                <p className="mt-4 text-lg font-bold uppercase tracking-wide text-gray-dark dark:text-white">
                  {item.title}
                </p>

                <p className="mt-3 text-sm leading-7 text-body/80 dark:text-white/90">
                  {item.description}
                </p>

                <div className="mt-4 rounded-sm border border-black/10 bg-[#f7f1de] px-4 py-3 dark:border-white/10 dark:bg-[#5a5a5a]">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                    Impact
                  </p>
                  <p className="mt-2 text-sm font-medium text-gray-dark dark:text-white">
                    {item.impact}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-full bg-black/5 px-3 py-1.5 text-xs font-medium text-gray-dark dark:bg-white/10 dark:text-white"
                    >
                      <Icon icon={tech.class} width={14} />
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectDialog
        open={isOpen}
        onClose={setIsOpen.off}
        project={selectedProject}
      />
    </section>
  );
};

export default Projects;
