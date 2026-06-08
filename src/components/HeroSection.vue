<template>
  <section id="home" class="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
    <!-- dot grid -->
    <div class="absolute inset-0 bg-dots-green pointer-events-none"></div>
    <!-- spinning rings -->
    <div class="absolute top-20 right-8 w-80 h-80 rounded-full border-2 border-primary-100/60 animate-spin-slow pointer-events-none"></div>
    <div class="absolute top-32 right-20 w-52 h-52 rounded-full border border-pink-100/50 pointer-events-none" style="animation:spin 14s linear infinite reverse"></div>

    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
      <div class="grid lg:grid-cols-2 gap-16 items-center">

        <!-- ── LEFT ── -->
        <div class="order-1">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-xs font-bold tracking-wide mb-8 animate-fade-in">
            <span class="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
            Open to opportunities
          </div>

          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-neutral-900 leading-[1.05] mb-2 animate-slide-right">
            Tadesse
          </h1>
          <h2 class="text-3xl sm:text-4xl font-black leading-tight mb-6 animate-slide-right animation-delay-100">
            <span class="gradient-text">Full Stack</span> &amp; Mobile<br>
            <span class="text-neutral-400 text-2xl font-semibold">Digital Platform Officer</span>
          </h2>

          <!-- Dark editor card -->
          <div class="code-block mb-8 animate-slide-right animation-delay-200">
            <div class="flex items-center gap-2 mb-3 pb-3 border-b border-[#21262d]">
              <span class="w-3 h-3 rounded-full bg-red-500"></span>
              <span class="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span class="w-3 h-3 rounded-full bg-primary-400"></span>
              <span class="ml-2 text-[#8b949e] text-xs font-mono">developer.ts</span>
            </div>
            <pre class="text-sm leading-7 select-none"><span class="text-[#ff7b72]">const</span> <span class="text-[#79c0ff]">me</span> <span class="text-[#c9d1d9]">= {</span>
  <span class="text-[#79c0ff]">name</span><span class="text-[#c9d1d9]">:</span>    <span class="text-[#a5d6ff]">"Tadesse Gebremicheal Berhe"</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">role</span><span class="text-[#c9d1d9]">:</span>    <span class="text-[#a5d6ff]">"Full Stack Developer"</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">company</span><span class="text-[#c9d1d9]">:</span> <span class="text-[#a5d6ff]">"Wegagen Bank S.C."</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">stack</span><span class="text-[#c9d1d9]">:</span>   <span class="text-[#c9d1d9]">[</span><span class="text-[#a5d6ff]">"Vue.js"</span><span class="text-[#c9d1d9]">,</span> <span class="text-[#a5d6ff]">"Node.js"</span><span class="text-[#c9d1d9]">,</span> <span class="text-[#a5d6ff]">"Flutter"</span><span class="text-[#c9d1d9]">],</span>
  <span class="text-[#79c0ff]">ai</span><span class="text-[#c9d1d9]">:</span>      <span class="text-[#a5d6ff]">"CNN Plant Disease Detection"</span><span class="text-[#c9d1d9]">,</span>
  <span class="text-[#79c0ff]">gpa</span><span class="text-[#c9d1d9]">:</span>     <span class="text-[#79c0ff]">3.97</span><span class="text-[#8b949e]"> // out of 4.00 🎓</span>
<span class="text-[#c9d1d9]">}</span></pre>
          </div>

          <div class="flex flex-wrap gap-4 mb-10 animate-slide-right animation-delay-400">
            <button @click="$emit('navigate','projects')" class="btn-primary">
              <fa-icon :icon="['fas','rocket']" />
              View Projects
            </button>
            <a href="https://t.me/tadiosgb" target="_blank" rel="noopener noreferrer" class="btn-outline-pink">
              <fa-icon :icon="['fab','telegram']" />
              Hire Me
            </a>
          </div>

          <!-- Stats -->
          <div class="flex flex-wrap gap-8 animate-fade-in animation-delay-600">
            <div v-for="s in stats" :key="s.label" class="group text-center">
              <div class="text-3xl font-black gradient-text group-hover:scale-110 transition-transform duration-200 inline-block">{{ s.value }}</div>
              <div class="text-neutral-400 text-xs font-medium mt-0.5">{{ s.label }}</div>
            </div>
          </div>
        </div>

        <!-- ── RIGHT: AI & Tech icon showcase ── -->
        <div class="order-2 flex justify-center">
          <div class="relative w-80 h-80 sm:w-96 sm:h-96">

            <!-- outer animated glow -->
            <div class="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-400/25 to-pink-400/15 blur-2xl scale-110 animate-pulse-slow pointer-events-none"></div>

            <!-- main dark card -->
            <div class="relative w-full h-full bg-[#1a1a2e] border border-[#2d2d4e] rounded-3xl overflow-hidden animate-float"
              style="box-shadow: 0 0 40px rgba(34,197,94,0.18), 0 0 80px rgba(34,197,94,0.07)">

              <!-- top identity bar -->
              <div class="flex items-center justify-between px-5 py-3.5 bg-[#0d1117] border-b border-[#21262d]">
                <div class="flex items-center gap-2.5">
                  <!-- profile photo -->
                  <div class="w-9 h-9 rounded-xl overflow-hidden border-2 border-primary-500/60 flex-shrink-0"
                    style="box-shadow: 0 0 8px rgba(34,197,94,0.35)">
                    <img src="../assets/profile.jpg" alt="Tadesse" class="w-full h-full object-cover object-top" />
                  </div>
                  <div>
                    <div class="text-white text-xs font-bold leading-none">Tadesse G. Berhe</div>
                    <div class="text-primary-400 text-[10px] mt-0.5">GPA 3.97 · MIT Mekelle</div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 px-2.5 py-1 bg-primary-900/50 border border-primary-700/40 rounded-full">
                  <span class="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse"></span>
                  <span class="text-primary-300 text-[10px] font-bold">Available</span>
                </div>
              </div>

              <!-- icon showcase grid -->
              <div class="flex flex-col items-center justify-center gap-4 px-5 py-5 h-[calc(100%-52px-52px)]">

                <!-- row 1 -->
                <div class="flex items-center gap-4">
                  <div v-for="icon in iconGrid[0]" :key="icon.label"
                    class="group flex flex-col items-center gap-1.5 cursor-default"
                    @mouseenter="activeIcon = icon.label"
                    @mouseleave="activeIcon = null">
                    <div :class="[
                      'w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 border',
                      activeIcon === icon.label ? icon.activeCls : 'border-[#2d2d4e] ' + icon.bg
                    ]">
                      <fa-icon :icon="icon.faIcon" :class="icon.color" />
                    </div>
                    <span class="text-[#8b949e] text-[9px] font-semibold group-hover:text-white transition-colors duration-200">{{ icon.label }}</span>
                  </div>
                </div>

                <!-- row 2: side icons + big AI center -->
                <div class="flex items-center gap-4">
                  <div v-for="(icon, idx) in iconGrid[1]" :key="icon.label">
                    <!-- center brain -->
                    <div v-if="idx === 1" class="flex flex-col items-center gap-1.5">
                      <div class="relative w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-default"
                        style="background: linear-gradient(135deg, rgba(34,197,94,0.2) 0%, rgba(236,72,153,0.15) 100%); border: 1px solid rgba(34,197,94,0.4); box-shadow: 0 0 24px rgba(34,197,94,0.4), 0 0 48px rgba(34,197,94,0.15)">
                        <!-- pulse ring -->
                        <div class="absolute inset-0 rounded-3xl border-2 border-primary-400/25 animate-ping" style="animation-duration:2.8s"></div>
                        <fa-icon :icon="['fas','brain']" class="text-3xl text-primary-400 relative z-10 drop-shadow-lg" />
                      </div>
                      <span class="text-primary-400 text-[10px] font-black tracking-wide">AI / CNN</span>
                    </div>
                    <!-- side icons -->
                    <div v-else
                      class="group flex flex-col items-center gap-1.5 cursor-default"
                      @mouseenter="activeIcon = icon.label"
                      @mouseleave="activeIcon = null">
                      <div :class="[
                        'w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 border',
                        activeIcon === icon.label ? icon.activeCls : 'border-[#2d2d4e] ' + icon.bg
                      ]">
                        <fa-icon :icon="icon.faIcon" :class="icon.color" />
                      </div>
                      <span class="text-[#8b949e] text-[9px] font-semibold group-hover:text-white transition-colors duration-200">{{ icon.label }}</span>
                    </div>
                  </div>
                </div>

                <!-- row 3 -->
                <div class="flex items-center gap-4">
                  <div v-for="icon in iconGrid[2]" :key="icon.label"
                    class="group flex flex-col items-center gap-1.5 cursor-default"
                    @mouseenter="activeIcon = icon.label"
                    @mouseleave="activeIcon = null">
                    <div :class="[
                      'w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 border',
                      activeIcon === icon.label ? icon.activeCls : 'border-[#2d2d4e] ' + icon.bg
                    ]">
                      <fa-icon :icon="icon.faIcon" :class="icon.color" />
                    </div>
                    <span class="text-[#8b949e] text-[9px] font-semibold group-hover:text-white transition-colors duration-200">{{ icon.label }}</span>
                  </div>
                </div>
              </div>

              <!-- bottom stats bar -->
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/95 to-transparent px-5 py-3.5">
                <div class="flex justify-between items-center">
                  <div v-for="s in bottomStats" :key="s.label" class="text-center">
                    <div class="text-primary-400 font-black text-sm leading-none">{{ s.value }}</div>
                    <div class="text-[#8b949e] text-[9px] font-medium mt-0.5">{{ s.label }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- floating tech badges outside -->
            <div v-for="b in badges" :key="b.label"
              :class="['absolute flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border shadow-sm animate-float bg-white', b.cls]"
              :style="{ top:b.top, left:b.left, right:b.right, bottom:b.bottom, animationDelay:b.delay }">
              <fa-icon :icon="b.faIcon" class="text-sm" />
              {{ b.label }}
            </div>

          </div>
        </div>

      </div>

      <!-- Scroll hint -->
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span class="text-neutral-300 text-[10px] tracking-[0.2em] uppercase">scroll</span>
        <div class="w-5 h-8 rounded-full border-2 border-neutral-200 flex items-start justify-center pt-1.5">
          <div class="w-1 h-2 rounded-full bg-primary-400 animate-bounce"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection',
  emits: ['navigate'],
  data() {
    return {
      activeIcon: null,
      stats: [
        { value: '3+',   label: 'Years Experience' },
        { value: '15+',  label: 'Projects Delivered' },
        { value: '3.97', label: 'GPA / 4.00' }
      ],
      bottomStats: [
        { value: '3+',    label: 'Companies' },
        { value: '15+',   label: 'Projects' },
        { value: 'CNN',   label: 'AI Thesis' },
        { value: '3.97',  label: 'GPA' }
      ],
      // 3×3 grid: row1, row2 (left · CENTER-brain · right), row3
      iconGrid: [
        // row 1
        [
          { label:'Vue.js',  faIcon:['fab','vuejs'],   color:'text-green-400',  bg:'bg-green-900/30',  activeCls:'scale-110 border-green-500/60 bg-green-900/50 shadow-lg' },
          { label:'Flutter', faIcon:['fab','android'], color:'text-blue-400',   bg:'bg-blue-900/30',   activeCls:'scale-110 border-blue-500/60 bg-blue-900/50 shadow-lg' },
          { label:'Node.js', faIcon:['fab','node'],    color:'text-primary-400',bg:'bg-primary-900/30',activeCls:'scale-110 border-primary-500/60 bg-primary-900/50 shadow-lg' }
        ],
        // row 2: left · AI-brain (idx=1, rendered separately) · right
        [
          { label:'Python',  faIcon:['fab','python'],  color:'text-yellow-400', bg:'bg-yellow-900/30', activeCls:'scale-110 border-yellow-500/60 bg-yellow-900/50 shadow-lg' },
          { label:'AI/CNN',  faIcon:['fas','brain'],   color:'text-primary-400',bg:'',                 activeCls:'' }, // placeholder — rendered as big center
          { label:'Docker',  faIcon:['fab','docker'],  color:'text-sky-400',    bg:'bg-sky-900/30',    activeCls:'scale-110 border-sky-500/60 bg-sky-900/50 shadow-lg' }
        ],
        // row 3
        [
          { label:'React',   faIcon:['fab','react'],   color:'text-cyan-400',   bg:'bg-cyan-900/30',   activeCls:'scale-110 border-cyan-500/60 bg-cyan-900/50 shadow-lg' },
          { label:'GitHub',  faIcon:['fab','github'],  color:'text-neutral-300',bg:'bg-neutral-800/50',activeCls:'scale-110 border-neutral-400/60 bg-neutral-700/50 shadow-lg' },
          { label:'AWS',     faIcon:['fab','aws'],     color:'text-orange-400', bg:'bg-orange-900/30', activeCls:'scale-110 border-orange-500/60 bg-orange-900/50 shadow-lg' }
        ]
      ],
      badges: [
        { label:'Vue.js',  faIcon:['fab','vuejs'],  cls:'border-green-200 text-green-700',   top:'2%',    left:'-8%',  delay:'0s'   },
        { label:'Flutter', faIcon:['fab','android'],cls:'border-blue-200 text-blue-700',     top:'8%',    right:'-8%', delay:'1s'   },
        { label:'Node.js', faIcon:['fab','node'],   cls:'border-primary-200 text-primary-700', bottom:'18%',left:'-10%',delay:'2s'  },
        { label:'AI/CNN',  faIcon:['fas','brain'],  cls:'border-pink-200 text-pink-700',     bottom:'8%', right:'-4%', delay:'1.5s' }
      ]
    }
  }
}
</script>
