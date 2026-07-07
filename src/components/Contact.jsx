import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { profile } from '../data/content';

const inputClass =
  'w-full bg-transparent border-0 border-b border-[#dbdbdb] pb-2 pt-1 text-[#333] text-sm focus:outline-none focus:border-[#333] transition-colors placeholder:text-[#b0b0b0]';

const labelClass = 'block text-[#6d6d6d] text-base mb-1';

export default function Contact() {
  const [status, setStatus] = useState('');

  return (
    <section id="contact" className="py-16 md:py-20 lg:py-24 bg-[#dbdbdb]">
      <div className="container mx-auto px-5 md:px-10 max-w-[1065px]">
        <p className="section-label mb-3">/ Contact Information</p>
        <h2 className="font-display text-3xl md:text-5xl font-normal tracking-tight text-[#333] mb-10 md:mb-12">
          Let&apos;s get <span className="text-[#e27500]">started</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
          <div className="lg:pr-6">
            <h3 className="font-display text-xl md:text-2xl font-semibold text-[#333] mb-2">
              How can I help?
            </h3>
            <p className="text-[#6d6d6d] text-sm md:text-base mb-8">
              I would love to hear more about your project or company.
            </p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="your_name" className={labelClass}>
                  Your Full Name <span className="text-[#6d6d6d]">*</span>
                </label>
                <input
                  id="your_name"
                  type="text"
                  required
                  placeholder="John Smith *"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="your_position" className={labelClass}>
                  Your Role <span className="text-[#6d6d6d]">*</span>
                </label>
                <input
                  id="your_position"
                  type="text"
                  required
                  placeholder="Founder, Recruiter, Freelancer, etc. *"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="your_email" className={labelClass}>
                  Your E-mail Address <span className="text-[#6d6d6d]">*</span>
                </label>
                <input
                  id="your_email"
                  type="email"
                  required
                  placeholder="mail@example.com *"
                  className={inputClass}
                />
              </div>

              <fieldset>
                <legend className={`${labelClass} mb-3`}>
                  Your status? <span className="text-[#6d6d6d]">*</span>
                </legend>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-[#6d6d6d]">
                    <input
                      type="radio"
                      name="your_status"
                      value="I have a project"
                      required
                      checked={status === 'project'}
                      onChange={() => setStatus('project')}
                      className="w-4 h-4 accent-[#333]"
                    />
                    I have a project
                  </label>
                  <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-[#6d6d6d]">
                    <input
                      type="radio"
                      name="your_status"
                      value="I am a recruiter"
                      checked={status === 'recruiter'}
                      onChange={() => setStatus('recruiter')}
                      className="w-4 h-4 accent-[#333]"
                    />
                    I am a recruiter
                  </label>
                </div>
              </fieldset>

              <div>
                <label htmlFor="project_scope" className={labelClass}>
                  More info <span className="text-[#6d6d6d]">*</span>
                </label>
                <textarea
                  id="project_scope"
                  rows={2}
                  required
                  placeholder="What's this about? Project, hiring, or opportunity? *"
                  className={`${inputClass} resize-none min-h-[60px]`}
                />
              </div>

              <button
                type="submit"
                className="w-full mt-4 inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#e27500] hover:bg-[#333] text-white text-sm font-medium rounded transition-colors duration-300"
              >
                Submit
                <ChevronRight size={16} strokeWidth={2.5} />
              </button>
            </form>
          </div>

          <div className="relative rounded-[20px] overflow-hidden min-h-[480px] lg:min-h-0">
            <img
              src={profile.image}
              alt={`${profile.firstName} ${profile.lastName}`}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />

            <div className="absolute top-8 left-8 w-[88px] h-[88px] rounded-full bg-white/95 flex flex-col items-center justify-center text-center shadow-md rotate-2 hover:rotate-1 hover:scale-110 transition-transform duration-300">
              <span className="text-[9px] font-semibold uppercase tracking-wide text-[#333] leading-tight px-2">
                Top Rated
                <br />
                Developer
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-7 md:p-8 flex flex-col justify-end min-h-[55%]">
              <p className="text-[#eaeaea] text-sm md:text-base leading-relaxed mb-4 max-w-md">
                If the work above fits what you need, send me a note. Share the goal, a link, budget
                range, and when you want to start. I&apos;ll reply with the next step.
              </p>
              <p className="font-display text-lg md:text-xl text-white tracking-wide">
                {profile.firstName} {profile.lastName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
