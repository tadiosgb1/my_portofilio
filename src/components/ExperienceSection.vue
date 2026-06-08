<template>
  <section id="experience" class="py-28 bg-neutral-50 relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 via-primary-400 to-pink-300"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <div class="section-eyebrow justify-center">
          <span class="w-6 h-px bg-primary-400"></span> My Journey <span class="w-6 h-px bg-primary-400"></span>
        </div>
        <h2 class="section-title">Experience &amp; <span class="gradient-text">Education</span></h2>
        <div class="section-divider mx-auto mt-4"></div>
      </div>

      <!-- Toggle -->
      <div class="flex justify-center gap-3 mb-14">
        <button @click="view='experience'"
          :class="['flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-300',
            view==='experience' ? 'bg-primary-500 border-primary-500 text-white shadow-sm' : 'border-neutral-200 text-neutral-500 hover:border-primary-300 hover:text-primary-600']">
          <fa-icon :icon="['fas','briefcase']" /> Work Experience
        </button>
        <button @click="view='education'"
          :class="['flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-300',
            view==='education' ? 'bg-pink-500 border-pink-500 text-white shadow-sm' : 'border-neutral-200 text-neutral-500 hover:border-pink-300 hover:text-pink-600']">
          <fa-icon :icon="['fas','graduation-cap']" /> Education
        </button>
      </div>

      <!-- Timeline -->
      <div class="relative max-w-4xl mx-auto">
        <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 via-pink-300 to-primary-100 md:-translate-x-px"></div>

        <!-- Work -->
        <transition-group tag="div" name="timeline" class="space-y-10">
          <div v-if="view==='experience'" v-for="(item, idx) in experiences" :key="item.company"
            :class="['relative flex gap-6 md:gap-0', idx%2===0 ? 'md:flex-row' : 'md:flex-row-reverse']"
            :style="{'--delay': idx*120+'ms'}">

            <div :class="['absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-neutral-50 shadow-md -translate-x-1.5 md:-translate-x-2 z-10 mt-6',
              item.current ? 'bg-primary-500' : 'bg-pink-400']"></div>

            <div :class="['w-full md:w-5/12 pl-12 md:pl-0', idx%2===0 ? 'md:pr-10' : 'md:pl-10']">
              <!-- Dark editor-style card -->
              <div class="card-dark group">
                <div class="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div class="flex items-center gap-2 mb-1">
                      <fa-icon :icon="['fas','briefcase']" :class="item.current ? 'text-primary-400' : 'text-pink-400'" class="text-sm" />
                      <h3 class="font-black text-white text-base leading-tight group-hover:text-primary-300 transition-colors duration-200">{{ item.role }}</h3>
                    </div>
                    <div class="flex items-center gap-2 pl-5">
                      <span :class="item.current ? 'text-primary-400' : 'text-pink-400'" class="font-semibold text-sm">{{ item.company }}</span>
                      <span class="text-[#2d2d4e]">·</span>
                      <span class="text-[#8b949e] text-xs">{{ item.type }}</span>
                    </div>
                  </div>
                  <span :class="[
                    'flex-shrink-0 text-xs px-2.5 py-1 rounded-full font-bold border',
                    item.current ? 'bg-primary-900/50 text-primary-300 border-primary-700/50'
                    : 'bg-neutral-800 text-neutral-400 border-neutral-700'
                  ]">{{ item.current ? '● Active' : item.period }}</span>
                </div>

                <ul class="space-y-2 mb-4 pl-1">
                  <li v-for="a in item.achievements" :key="a" class="flex items-start gap-2 text-sm">
                    <fa-icon :icon="['fas','circle-check']" :class="item.current ? 'text-primary-500' : 'text-pink-400'" class="flex-shrink-0 mt-0.5" />
                    <span class="text-[#c9d1d9]">{{ a }}</span>
                  </li>
                </ul>

                <div class="flex flex-wrap gap-1.5 pt-3 border-t border-[#2d2d4e]">
                  <span v-for="t in item.tech" :key="t" class="tag-dark">{{ t }}</span>
                </div>
              </div>
            </div>

            <div :class="['hidden md:flex md:w-5/12 items-center', idx%2===0 ? 'md:pl-10' : 'md:pr-10 justify-end']">
              <div>
                <div class="font-mono text-sm text-neutral-500">{{ item.period }}</div>
                <div class="text-neutral-300 text-xs mt-0.5">{{ item.duration }}</div>
              </div>
            </div>
          </div>
        </transition-group>

        <!-- Education -->
        <transition-group tag="div" name="timeline" class="space-y-10">
          <div v-if="view==='education'" v-for="(item, idx) in education" :key="item.institution"
            :class="['relative flex gap-6 md:gap-0', idx%2===0 ? 'md:flex-row' : 'md:flex-row-reverse']">

            <div class="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-pink-500 border-4 border-neutral-50 shadow-md -translate-x-1.5 md:-translate-x-2 z-10 mt-6"></div>

            <div :class="['w-full md:w-5/12 pl-12 md:pl-0', idx%2===0 ? 'md:pr-10' : 'md:pl-10']">
              <div class="card-dark group">
                <div class="flex items-center gap-3 mb-3">
                  <div class="w-10 h-10 rounded-xl bg-pink-900/50 text-pink-400 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <fa-icon :icon="['fas', item.faIcon]" />
                  </div>
                  <div>
                    <h3 class="font-black text-white text-sm group-hover:text-pink-300 transition-colors duration-200">{{ item.degree }}</h3>
                    <div class="text-pink-400 font-semibold text-xs mt-0.5">{{ item.institution }}</div>
                  </div>
                </div>
                <div class="font-mono text-[#8b949e] text-xs mb-3">{{ item.period }}</div>
                <p class="text-[#c9d1d9] text-sm leading-relaxed">{{ item.description }}</p>
                <div class="flex flex-wrap gap-1.5 mt-3">
                  <span v-for="t in item.tags" :key="t" class="tag-pink">{{ t }}</span>
                </div>
              </div>
            </div>

            <div :class="['hidden md:flex md:w-5/12 items-center', idx%2===0 ? 'md:pl-10' : 'md:pr-10 justify-end']">
              <div class="font-mono text-sm text-neutral-500">{{ item.period }}</div>
            </div>
          </div>
        </transition-group>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ExperienceSection',
  data() {
    return {
      view: 'experience',
      experiences: [
        {
          role: 'Digital Platform Officer',
          company: 'Wegagen Bank S.C.',
          type: 'Full-time', period: 'Apr 2025 – Present', duration: 'Current', current: true,
          achievements: [
            'Digital banking platform development & integrations',
            'CyberSource payment solutions implementation',
            'Remittance app development & digital financial systems',
            'Cron-based automatic report generation system',
            'Web-based mobile banking platform participation',
            'Banking system & payment gateway integrations',
            'ATM Locator Application'
          ],
          tech: ['Vue.js','Node.js','Flutter','CyberSource','WSO2','REST API']
        },
        {
          role: 'Front-End Developer',
          company: 'Act ICT PLC',
          type: 'Full-time', period: 'Sep 2024 – Mar 2025', duration: '7 months', current: false,
          achievements: [
            'Retailer Web Portal development',
            'Property Management System',
            'Multi-Level Marketing platforms',
            'City Mobility Web portal',
            'Message Integrator system',
            'Various enterprise websites'
          ],
          tech: ['Vue.js','JavaScript','Tailwind CSS','REST API','HTML5']
        },
        {
          role: 'Full Stack / Front-End Developer',
          company: 'Grand Technology PLC',
          type: 'Full-time', period: 'Feb 2024 – Mar 2025', duration: '13 months', current: false,
          achievements: [
            'Frontend development for enterprise systems',
            'Payment Management & Brokerage Systems',
            'Mifos Microfinance platform customization',
            'Moodle Learning Management System implementation'
          ],
          tech: ['Vue.js','Node.js','Mifos','Moodle','Docker','PostgreSQL']
        }
      ],
      education: [
        {
          faIcon: 'graduation-cap',
          degree: 'B.Sc. Information Technology — GPA 3.97/4.00',
          institution: 'Mekelle Institute of Technology (MIT)',
          period: '2020 – 2024',
          description: 'Graduated with distinction (3.97/4.00 GPA). Achieved 79% on National Exit Examination. Final Year Thesis: CNN-based Automatic Early Plant Disease Detection for indigenous Ethiopian plants.',
          tags: ['Software Engineering','AI/ML','CNN','Python','Top Graduate']
        },
        {
          faIcon: 'certificate',
          degree: 'AI Storytelling Trainer Certificate',
          institution: 'Sustainable Technology Solutions / USAID',
          period: '2024',
          description: 'Facilitated AI storytelling training for girls — covering AI image generation and video production, organized by STS with USAID funding.',
          tags: ['AI','Training','USAID','Community Impact']
        },
        {
          faIcon: 'certificate',
          degree: 'System Administration & Dot Ethiopia',
          institution: 'Various',
          period: '2023–2024',
          description: 'Certified in system administration and Dot Ethiopia digital skills program.',
          tags: ['Linux','System Admin','Dot Ethiopia']
        }
      ]
    }
  }
}
</script>

<style scoped>
.timeline-enter-active { transition: all 0.5s cubic-bezier(0.34,1.4,0.64,1); transition-delay: var(--delay,0ms); }
.timeline-leave-active  { transition: all 0.2s ease; }
.timeline-enter-from    { opacity:0; transform:translateX(-30px); }
.timeline-leave-to      { opacity:0; transform:scale(0.95); }
</style>
