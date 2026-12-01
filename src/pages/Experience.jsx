import React, { useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { experienceData } from "../data/experienceData";

const Experience = () => {
  const { dark } = useContext(ProjectContext);
  const accent = dark ? "text-[#ffb703]" : "text-[#72b626]";
  const accentBorder = dark ? "border-[#ffb703]" : "border-[#72b626]";
  const renderTags = (tags) => (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className={`${
            dark ? "bg-gray-700" : "bg-[#f3f4f6]"
          } px-4 py-1 rounded-full text-sm font-medium`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
  return (
    <section
      className={`${
        dark ? "bg-gray-900" : "bg-white"
      } flex justify-center min-h-screen`}
    >
      <div className="flex flex-col w-full max-w-4xl px-6 gap-12 py-12">
        <h1 className="text-center capitalize text-4xl font-semibold">
          Work <span className={accent}>Experience</span>
        </h1>

        <div className="flex flex-col gap-12">
          {experienceData.map((e) => (
            <article
              key={e.id}
              className={`border-l-4 ${accentBorder} pl-5 md:pl-8 flex flex-col gap-4`}
            >
              <div className="flex flex-col gap-1 md:flex-row md:justify-between md:items-baseline md:gap-4">
                <h2 className="text-2xl font-semibold">{e.role}</h2>
                <span className={`${accent} font-medium md:whitespace-nowrap`}>
                  {e.period}
                </span>
              </div>
              <p className="text-lg font-medium">{e.company}</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 tracking-wide">
                {e.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
              {renderTags(e.techStack)}
              {e.teamStack && (
                <div className="flex flex-col gap-2">
                  <span className={`${accent} font-medium`}>Team stack</span>
                  {renderTags(e.teamStack)}
                </div>
              )}
              {e.reference && (
                <p className="break-words">
                  <span className={`${accent} font-medium`}>Reference</span>:{" "}
                  {e.reference.name},{" "}
                  <a
                    href={`mailto:${e.reference.email}`}
                    className={`${accent} underline text-sm md:text-base`}
                  >
                    {e.reference.email}
                  </a>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
