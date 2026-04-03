import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { Icon } from "@iconify/react";
import AwesomeSlider from "react-awesome-slider";
import { ProjectType } from "@/i18n/config";

interface Props {
  open: boolean;
  onClose: () => void;
  project?: ProjectType;
}

const ProjectDialog = ({ open, onClose, project }: Props) => {
  if (!project) {
    return null;
  }

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel className="relative w-full max-w-4xl overflow-hidden rounded-sm bg-white text-left shadow-xl transition-all dark:bg-[#5f5f5f] dark:text-white">
                <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                      Project Details
                    </p>
                    <h2 className="mt-2 text-lg font-bold">{project.title}</h2>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-black/5 p-2 transition hover:scale-105 dark:bg-white/10"
                  >
                    <Icon icon="material-symbols:close-rounded" width={24} />
                  </button>
                </div>

                <div className="grid gap-8 p-5 md:grid-cols-[1.2fr_0.8fr] md:p-8">
                  <div className="overflow-hidden rounded-sm border border-black/10 dark:border-white/10">
                    <AwesomeSlider className="w-full" organicArrows={false}>
                      {project.images.map((image) => (
                        <div data-src={image} key={image} />
                      ))}
                    </AwesomeSlider>
                  </div>

                  <div>
                    <div className="rounded-sm border border-black/10 bg-[#f7f1de] px-4 py-3 dark:border-white/10 dark:bg-[#6a6a6a]">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                        Impact
                      </p>
                      <p className="mt-2 text-sm leading-6">{project.impact}</p>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-body/85 dark:text-white/90">
                      {project.description}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                        Highlights
                      </p>
                      <div className="mt-3 grid gap-3">
                        {project.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-start gap-3 rounded-sm border border-black/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#6a6a6a]"
                          >
                            <Icon
                              icon="mdi:check-circle-outline"
                              width={18}
                              className="mt-0.5 text-[#AE944F] dark:text-[#e9d5a1]"
                            />
                            <p className="text-sm leading-6">{highlight}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#AE944F] dark:text-[#e9d5a1]">
                        Technology
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {project.technologies.map((tech) => (
                          <div
                            key={tech.name}
                            className="flex min-w-[110px] items-center gap-3 rounded-sm bg-black/5 px-3 py-2 dark:bg-white/10"
                          >
                            <Icon icon={tech.class} fontSize="24px" />
                            <p className="text-xs font-medium">{tech.name}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#353239] px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] dark:bg-white dark:text-[#353239]"
                    >
                      Explore Project
                      <Icon icon="mdi:arrow-top-right" width={18} />
                    </a>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default ProjectDialog;
