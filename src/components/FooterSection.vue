<template>
  <footer class="bg-[#0d1117] text-white relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-pink-400 to-primary-300"></div>

    <!-- background code decoration -->
    <div class="absolute inset-0 font-mono text-[10px] text-primary-900/40 leading-6 overflow-hidden pointer-events-none select-none p-8">
      const dev = new Developer({ name:"Tadesse", stack:["Vue","Node","Flutter"], gpa:3.97, ai:"CNN" });
      dev.build().then(ship).catch(coffee); // Wegagen Bank · Act ICT · Grand Technology
      flutter pub get &amp;&amp; npm install &amp;&amp; python train.py --model cnn --epochs 50
    </div>

    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">

      <div class="grid md:grid-cols-4 gap-10 mb-14">

        <!-- Brand -->
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5 mb-5">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-pink-500 flex items-center justify-center font-black text-white shadow-sm">TG</div>
            <div>
              <div class="font-black text-white text-lg leading-none">Tadesse<span class="text-primary-400">.</span>dev</div>
              <div class="text-[#8b949e] text-xs">Full Stack Developer · Digital Platform Officer</div>
            </div>
          </div>
          <p class="text-[#8b949e] text-sm leading-relaxed max-w-xs mb-6">
            Building fintech platforms, mobile apps, and AI-powered solutions. Currently at Wegagen Bank S.C.
          </p>
          <div class="flex gap-3">
            <a v-for="s in socials" :key="s.name" :href="s.url" target="_blank" rel="noopener noreferrer" :aria-label="s.name"
              class="w-9 h-9 rounded-xl bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#8b949e] hover:text-primary-400 hover:border-primary-700/60 hover:-translate-y-1 transition-all duration-300">
              <fa-icon :icon="s.faIcon" class="text-sm" />
            </a>
          </div>
        </div>

        <!-- Navigation -->
        <div>
          <h4 class="text-white font-bold text-xs uppercase tracking-widest mb-5">Navigation</h4>
          <ul class="space-y-3">
            <li v-for="item in navItems" :key="item.id">
              <button @click="$emit('navigate', item.id)"
                class="text-[#8b949e] hover:text-primary-400 text-sm transition-colors duration-200 flex items-center gap-2 group">
                <span class="w-4 h-px bg-[#30363d] group-hover:bg-primary-500 group-hover:w-6 transition-all duration-300"></span>
                {{ item.label }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-white font-bold text-xs uppercase tracking-widest mb-5">Contact</h4>
          <ul class="space-y-3 text-sm text-[#8b949e]">
            <li>
              <a href="mailto:tadiosgb27@gmail.com" class="hover:text-primary-400 transition-colors duration-200 flex items-center gap-2">
                <fa-icon :icon="['fas','envelope']" class="text-xs w-4" /> tadiosgb27@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+251963275521" class="hover:text-primary-400 transition-colors duration-200 flex items-center gap-2">
                <fa-icon :icon="['fas','phone']" class="text-xs w-4" /> +251 963 275 521
              </a>
            </li>
            <li class="flex items-center gap-2">
              <fa-icon :icon="['fas','location-dot']" class="text-xs w-4" /> Addis Ababa, Ethiopia
            </li>
            <li>
              <a href="https://github.com/tadiosgb1" target="_blank" rel="noopener noreferrer" class="hover:text-primary-400 transition-colors duration-200 flex items-center gap-2">
                <fa-icon :icon="['fab','github']" class="text-xs w-4" /> github.com/tadiosgb1
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Tech strip -->
      <div class="py-5 border-y border-[#21262d] mb-8">
        <p class="text-[#8b949e] text-xs text-center mb-4 uppercase tracking-widest">Built with</p>
        <div class="flex flex-wrap justify-center gap-3">
          <span v-for="tech in techStack" :key="tech.name"
            class="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] border border-[#30363d] rounded-lg text-xs text-[#8b949e] hover:border-primary-700/60 hover:text-primary-400 transition-all duration-200 cursor-default">
            <fa-icon v-if="tech.faIcon" :icon="tech.faIcon" class="text-xs" />
            <span v-else>{{ tech.emoji }}</span>
            {{ tech.name }}
          </span>
        </div>
      </div>

      <!-- Bottom -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-[#8b949e] text-sm">
          © {{ year }} <span class="text-primary-400 font-semibold">Tadesse Gebremicheal Berhe</span>. All rights reserved.
        </p>
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
          <span class="text-[#8b949e]">Available for work</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterSection',
  emits: ['navigate'],
  data() {
    return {
      year: new Date().getFullYear(),
      navItems: [
        { id:'home',label:'Home' }, { id:'about',label:'About' },
        { id:'skills',label:'Skills' }, { id:'experience',label:'Experience' },
        { id:'projects',label:'Projects' }, { id:'contact',label:'Contact' }
      ],
      techStack: [
        { name:'Vue.js',    faIcon:['fab','vuejs'] },
        { name:'Node.js',   faIcon:['fab','node'] },
        { name:'Flutter',   faIcon:['fab','android'] },
        { name:'Tailwind',  emoji:'🎨' },
        { name:'Vite',      emoji:'⚡' },
        { name:'Python',    faIcon:['fab','python'] },
        { name:'Docker',    faIcon:['fab','docker'] },
        { name:'AWS',       faIcon:['fab','aws'] }
      ],
      socials: [
        { name:'GitHub',   url:'https://github.com/tadiosgb1', faIcon:['fab','github']   },
        { name:'LinkedIn', url:'https://linkedin.com',          faIcon:['fab','linkedin']  },
        { name:'Telegram', url:'https://t.me',                  faIcon:['fab','telegram']  },
        { name:'WhatsApp', url:'https://wa.me/251963275521',    faIcon:['fab','whatsapp']  }
      ]
    }
  }
}
</script>
