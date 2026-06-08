<template>
  <section id="about" class="py-28 bg-neutral-50 relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-pink-400 to-primary-300"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-20">
        <div class="section-eyebrow justify-center">
          <span class="w-6 h-px bg-primary-400"></span> About Me <span class="w-6 h-px bg-primary-400"></span>
        </div>
        <h2 class="section-title">Who I <span class="gradient-text">Am</span></h2>
        <div class="section-divider mx-auto mt-4"></div>
      </div>

      <div class="grid lg:grid-cols-2 gap-16 items-start">

        <!-- LEFT: dark code card -->
        <div :class="['transition-all duration-700', visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12']">
          <div class="card-dark relative group mb-6">
            <!-- editor bar -->
            <div class="flex items-center gap-2 mb-4 pb-3 border-b border-[#2d2d4e]">
              <span class="w-3 h-3 rounded-full bg-red-500"></span>
              <span class="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span class="w-3 h-3 rounded-full bg-primary-400"></span>
              <span class="ml-2 text-[#8b949e] text-xs font-mono">about.js</span>
            </div>
            <pre class="font-mono text-sm leading-7 text-[#c9d1d9] overflow-x-auto"><span class="text-[#ff7b72]">const</span> <span class="text-[#79c0ff]">tadesse</span> <span class="text-[#c9d1d9]">= {</span>
  <span class="text-[#79c0ff]">name</span><span class="text-[#c9d1d9]">:</span>     <span class="text-[#a5d6ff]">"Tadesse Gebremicheal Berhe"</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">role</span><span class="text-[#c9d1d9]">:</span>     <span class="text-[#a5d6ff]">"Full Stack Developer &amp; DPO"</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">company</span><span class="text-[#c9d1d9]">:</span>  <span class="text-[#a5d6ff]">"Wegagen Bank S.C."</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">location</span><span class="text-[#c9d1d9]">:</span> <span class="text-[#a5d6ff]">"Addis Ababa, Ethiopia"</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">gpa</span><span class="text-[#c9d1d9]">:</span>      <span class="text-primary-300">3.97</span><span class="text-[#8b949e]">, // MIT Mekelle — Top Graduate</span>
  <span class="text-[#79c0ff]">thesis</span><span class="text-[#c9d1d9]">:</span>   <span class="text-[#a5d6ff]">"CNN Early Plant Disease Detection"</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">languages</span><span class="text-[#c9d1d9]">:</span> <span class="text-[#c9d1d9]">[</span><span class="text-[#a5d6ff]">"Tigrigna"</span><span class="text-[#c9d1d9]">,</span><span class="text-[#a5d6ff]">"Amharic"</span><span class="text-[#c9d1d9]">,</span><span class="text-[#a5d6ff]">"English"</span><span class="text-[#c9d1d9]">],</span>
  <span class="text-[#79c0ff]">available</span><span class="text-[#c9d1d9]">:</span> <span class="text-primary-300">true</span>
<span class="text-[#c9d1d9]">}</span></pre>
          </div>

          <!-- Contact quick links -->
          <div class="grid grid-cols-2 gap-3">
            <a v-for="c in quickContacts" :key="c.label" :href="c.href"
              :target="c.external ? '_blank' : undefined"
              :rel="c.external ? 'noopener noreferrer' : undefined"
              class="flex items-center gap-3 p-3 bg-white border border-neutral-200 rounded-xl hover:border-primary-300 hover:shadow-sm transition-all duration-200 group">
              <div :class="['w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm', c.iconBg]">
                <fa-icon :icon="c.faIcon" />
              </div>
              <div class="min-w-0">
                <div class="text-neutral-400 text-[10px] font-bold uppercase tracking-wide">{{ c.label }}</div>
                <div class="text-neutral-700 text-xs font-medium truncate group-hover:text-primary-600 transition-colors">{{ c.value }}</div>
              </div>
            </a>
          </div>
        </div>

        <!-- RIGHT: bio -->
        <div :class="['transition-all duration-700 delay-200', visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12']">
          <span class="badge-green mb-4 inline-flex items-center gap-1.5">
            <fa-icon :icon="['fas','circle-check']" class="text-primary-500" /> Available for hire
          </span>

          <h3 class="text-2xl font-black text-neutral-900 mb-5 leading-snug">
            Innovative Developer &amp;<br>
            <span class="gradient-text-pink">Digital Platform Officer</span>
          </h3>

          <p class="text-neutral-500 leading-relaxed mb-4">
            I'm a Full Stack Developer and Digital Platform Officer at <strong class="text-neutral-800">Wegagen Bank S.C.</strong>,
            specializing in <span class="font-semibold text-primary-600">Vue.js</span>,
            <span class="font-semibold text-green-600">Node.js</span>, and
            <span class="font-semibold text-blue-600">Flutter</span>. I build scalable banking platforms, payment integrations, and mobile solutions.
          </p>
          <p class="text-neutral-500 leading-relaxed mb-6">
            I graduated from <strong class="text-neutral-800">Mekelle Institute of Technology</strong> with a GPA of
            <span class="font-black text-primary-600">3.97/4.00</span>, and my final-year thesis applied
            <strong class="text-neutral-800">Convolutional Neural Networks (CNN)</strong> for automatic early detection of plant diseases in indigenous Ethiopian plants — bridging AI and agriculture.
          </p>

          <!-- Highlights checklist -->
          <div class="space-y-2.5 mb-8">
            <div v-for="h in highlights" :key="h"
              class="flex items-start gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors duration-200 group cursor-default">
              <div class="w-5 h-5 rounded-full bg-primary-100 border border-primary-300 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary-500 group-hover:border-primary-500 transition-all duration-300">
                <fa-icon :icon="['fas','check']" class="text-[9px] text-primary-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <span class="text-neutral-600 text-sm group-hover:text-neutral-900 transition-colors duration-200">{{ h }}</span>
            </div>
          </div>

          <div class="flex flex-wrap gap-4">
            <a href="/resume.pdf" download class="btn-primary">
              <fa-icon :icon="['fas','download']" /> Download CV
            </a>
            <a href="https://github.com/tadiosgb1" target="_blank" rel="noopener noreferrer" class="btn-outline-green">
              <fa-icon :icon="['fab','github']" /> GitHub
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  data() {
    return {
      visible: false,
      quickContacts: [
        { label:'Email',    value:'tadiosgb27@gmail.com',          href:'mailto:tadiosgb27@gmail.com',          faIcon:['fas','envelope'],      iconBg:'bg-primary-100 text-primary-600', external:false },
        { label:'Phone',    value:'+251 963 275 521',               href:'tel:+251963275521',                     faIcon:['fas','phone'],          iconBg:'bg-green-100 text-green-600',     external:false },
        { label:'GitHub',   value:'github.com/tadiosgb1',           href:'https://github.com/tadiosgb1',          faIcon:['fab','github'],         iconBg:'bg-neutral-900 text-white',       external:true  },
        { label:'Location', value:'Addis Ababa, Ethiopia',          href:'#',                                    faIcon:['fas','location-dot'],   iconBg:'bg-pink-100 text-pink-600',       external:false }
      ],
      highlights: [
        'Digital banking platform development at Wegagen Bank S.C.',
        'CyberSource payment & remittance system integration',
        'Cross-platform mobile development with Flutter (Android & iOS)',
        'Vue.js frontend & Node.js backend architecture',
        'WSO2 Micro Integrator & API Manager for enterprise integrations',
        'AI research: CNN-based early plant disease detection system',
        'USAID AI Storytelling Training Facilitator'
      ]
    }
  },
  mounted() {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { this.visible = true; io.disconnect() } }, { threshold: 0.15 })
    io.observe(this.$el)
  }
}
</script>
