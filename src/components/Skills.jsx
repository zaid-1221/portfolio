import { Fragment } from 'react';
import { skills, profile } from '../data/content';

const STICKY_TOP = 200;
const STICKY_STEP = 12;

const cardTransforms = [
  'translateX(5px) rotate(-1deg)',
  'translateX(-5px) rotate(1deg)',
  'translateX(-5px) rotate(-1deg)',
  'translateX(5px) rotate(1deg)',
];

function SkillCardContent({ skill }) {
  return (
    <>
      <p className="text-sm italic text-[#8e8e8e] mb-5">{skill.label}</p>
      <h3 className="font-display text-2xl md:text-3xl font-semibold mb-6">
        {skill.num}. {skill.title}
      </h3>
      <p className="text-[#444] leading-relaxed mb-6">{skill.description}</p>
      <ul className="text-sm text-[#a5a5a5] tracking-tight space-y-2.5 list-disc pl-5">
        {skill.tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </>
  );
}

export default function Skills({ scrollFly = false }) {
  return (
    <section id="skills" className="py-12 md:py-16 bg-[#dbdbdb]">
      <div className="container mx-auto px-5 md:px-[5%] max-w-[1065px]">
        <div className="flex flex-col lg:flex-row lg:items-start">
          <div className="w-full lg:w-1/2 lg:pr-[1.92%]">
            <div className="mb-6 lg:mb-8 lg:mt-10">
              <p className="section-label mb-5 normal-case tracking-normal text-sm">
                / Services, Skills, Abilities
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                What I do <span className="text-[#ff8a00]">best</span>
                <span className="text-[#ff8a00]">?</span>
              </h2>
              <p className="text-[#6b6b6b] max-w-md leading-relaxed lg:mb-2">
                I build brands and digital products — creating web experiences that help businesses grow
                and make a real impact.
              </p>
            </div>

            <div className="skills-stack">
              <div className="lg:hidden space-y-6">
                {skills.map((skill, i) => (
                  <article
                    key={skill.title}
                    className="skills-stack-card bg-white border border-[#eaeaea] rounded-[35px] px-8 py-10 shadow-[2px_2px_70px_33px_#eaeaea]"
                    style={{ transform: cardTransforms[i % cardTransforms.length] }}
                  >
                    <SkillCardContent skill={skill} />
                  </article>
                ))}
              </div>

              <div className="hidden lg:block skills-stack-track">
                {skills.map((skill, i) => (
                  <Fragment key={skill.title}>
                    {i > 0 && <div className="skills-stack-spacer" aria-hidden="true" />}
                    <article
                      className="skills-stack-card sticky bg-white border border-[#eaeaea] rounded-[35px] px-[10%] py-[7%] shadow-[2px_2px_70px_33px_#eaeaea]"
                      style={{
                        top: `${STICKY_TOP + i * STICKY_STEP}px`,
                        zIndex: i + 1,
                        transform: cardTransforms[i % cardTransforms.length],
                      }}
                    >
                      <SkillCardContent skill={skill} />
                    </article>
                  </Fragment>
                ))}
                <div className="skills-stack-spacer skills-stack-spacer--end" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="hidden lg:block w-1/2 lg:px-[3.84%] self-stretch">
            <div className="sticky" style={{ top: `${STICKY_TOP}px` }}>
              {scrollFly ? (
                <div
                  className="w-[270px] h-[380px] max-w-sm ml-auto invisible"
                  aria-hidden="true"
                />
              ) : (
                <div className="rounded-[2rem] overflow-hidden border border-[#e8e8e8] shadow-[2px_2px_50px_20px_rgba(0,0,0,0.08)] aspect-[3/4] max-w-sm ml-auto relative">
                  <img
                    src={profile.heroImage}
                    alt={`${profile.firstName} ${profile.lastName}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h3 className="font-display text-2xl font-semibold">
                      {profile.firstName} {profile.lastName}
                    </h3>
                    <p className="text-white/80 text-sm mt-1">{profile.title}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
