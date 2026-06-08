<template>
  <section id="skills" class="py-28 bg-white relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 rounded-bl-full bg-gradient-to-bl from-primary-50 to-transparent pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-64 h-64 rounded-tr-full bg-gradient-to-tr from-pink-50 to-transparent pointer-events-none"></div>

    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <div class="section-eyebrow justify-center">
          <span class="w-6 h-px bg-pink-400"></span> Technical Arsenal <span class="w-6 h-px bg-pink-400"></span>
        </div>
        <h2 class="section-title">Skills &amp; <span class="gradient-text">Technologies</span></h2>
        <div class="section-divider mx-auto mt-4"></div>
      </div>

      <!-- Category filter -->
      <div class="flex flex-wrap justify-center gap-2 mb-12">
        <button v-for="cat in categories" :key="cat.id" @click="activeCategory = cat.id"
          :class="[
            'flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300',
            activeCategory === cat.id
              ? 'bg-primary-500 border-primary-500 text-white shadow-sm'
              : 'bg-white border-neutral-200 text-neutral-600 hover:border-primary-300 hover:text-primary-600'
          ]">
          <fa-icon :icon="cat.faIcon" class="text-xs" />
          {{ cat.label }}
        </button>
      </div>

      <!-- Skills grid — slide in from left -->
      <transition-group tag="div" name="skill-card" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="(skill, i) in filteredSkills" :key="skill.name"
          class="card-dark group cursor-default"
          :style="{ transitionDelay: i * 55 + 'ms' }">

          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3', skill.iconBg]">
                <fa-icon v-if="skill.faIcon" :icon="skill.faIcon" />
                <span v-else>{{ skill.emoji }}</span>
              </div>
              <div>
                <div class="font-bold text-white group-hover:text-primary-300 transition-colors duration-200">{{ skill.name }}</div>
                <div class="text-[#8b949e] text-xs mt-0.5">{{ skill.category }}</div>
              </div>
            </div>
            <span :class="[
              'text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0',
              skill.level >= 90 ? 'bg-primary-900/50 text-primary-300 border border-primary-700/50'
              : skill.level >= 75 ? 'bg-pink-900/40 text-pink-300 border border-pink-700/40'
              : 'bg-neutral-800 text-neutral-400 border border-neutral-700'
            ]">
              {{ skill.level >= 90 ? 'Expert' : skill.level >= 75 ? 'Advanced' : 'Proficient' }}
            </span>
          </div>

          <!-- Progress bar -->
          <div class="space-y-1.5 mb-4">
            <div class="flex justify-between text-xs text-[#8b949e]">
              <span>Proficiency</span>
              <span class="font-semibold text-[#c9d1d9]">{{ skill.level }}%</span>
            </div>
            <div class="h-2 bg-[#0d1117] rounded-full overflow-hidden border border-[#21262d]">
              <div class="h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                :class="skill.level >= 90 ? 'bg-gradient-to-r from-primary-500 to-primary-400' : 'bg-gradient-to-r from-pink-500 to-pink-400'"
                :style="{ width: animate ? skill.level + '%' : '0%' }">
                <!-- shimmer -->
                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <span v-for="t in skill.tags" :key="t" class="tag-dark">{{ t }}</span>
          </div>
        </div>
      </transition-group>

      <!-- Tools marquee -->
      <div class="mt-20">
        <p class="text-center text-neutral-400 text-xs font-bold uppercase tracking-widest mb-6">Also in my toolkit</p>
        <div class="relative overflow-hidden">
          <div class="flex gap-3 animate-marquee whitespace-nowrap">
            <span v-for="t in tools.concat(tools)" :key="t + Math.random()"
              class="inline-flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-neutral-600 text-sm rounded-xl font-medium hover:border-primary-300 hover:text-primary-600 transition-all duration-200 cursor-default flex-shrink-0">
              <fa-icon v-if="t.faIcon" :icon="t.faIcon" class="text-xs" />
              {{ t.name }}
            </span>
          </div>
          <div class="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
          <div class="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'SkillsSection',
  data() {
    return {
      activeCategory: 'all',
      animate: false,
      categories: [
        { id:'all',      label:'All',        faIcon:['fas','layer-group'] },
        { id:'frontend', label:'Frontend',   faIcon:['fas','laptop-code'] },
        { id:'backend',  label:'Backend',    faIcon:['fas','server'] },
        { id:'mobile',   label:'Mobile',     faIcon:['fas','mobile'] },
        { id:'devops',   label:'DevOps',     faIcon:['fas','gear'] },
        { id:'ai',       label:'AI / Data',  faIcon:['fas','brain'] }
      ],
      skills: [
        { name:'Vue.js',        faIcon:['fab','vuejs'],  iconBg:'bg-green-900/50 text-green-400',   level:92, category:'Frontend',  group:'frontend', tags:['Vue 3','Options API','Pinia','Vuex'] },
        { name:'JavaScript',    faIcon:['fab','js'],     iconBg:'bg-yellow-900/50 text-yellow-300', level:90, category:'Frontend',  group:'frontend', tags:['ES6+','TypeScript','DOM','Async'] },
        { name:'HTML5 / CSS3',  faIcon:['fab','html5'],  iconBg:'bg-orange-900/50 text-orange-400', level:95, category:'Frontend',  group:'frontend', tags:['Tailwind','Bootstrap','Responsive'] },
        { name:'React',         faIcon:['fab','react'],  iconBg:'bg-cyan-900/50 text-cyan-400',     level:78, category:'Frontend',  group:'frontend', tags:['Hooks','Redux','Next.js'] },
        { name:'Node.js',       faIcon:['fab','node'],   iconBg:'bg-green-900/50 text-green-400',   level:88, category:'Backend',   group:'backend',  tags:['Express','REST API','GraphQL'] },
        { name:'Django',        emoji:'🐍',              iconBg:'bg-emerald-900/50 text-emerald-400',level:75, category:'Backend',  group:'backend',  tags:['Python','REST','ORM'] },
        { name:'WSO2 Platform', emoji:'⚙️',             iconBg:'bg-purple-900/50 text-purple-400', level:80, category:'Backend',   group:'backend',  tags:['Micro Integrator','API Manager','ActiveMQ'] },
        { name:'Flutter',       faIcon:['fab','android'],iconBg:'bg-blue-900/50 text-blue-400',     level:88, category:'Mobile',    group:'mobile',   tags:['Dart','Android','iOS','BLoC'] },
        { name:'React Native',  faIcon:['fab','react'],  iconBg:'bg-sky-900/50 text-sky-400',       level:75, category:'Mobile',    group:'mobile',   tags:['Expo','Navigation'] },
        { name:'Docker / K8s',  faIcon:['fab','docker'], iconBg:'bg-blue-900/50 text-blue-400',     level:78, category:'DevOps',    group:'devops',   tags:['Docker','Kubernetes','Jenkins'] },
        { name:'Linux / VPS',   faIcon:['fas','server'], iconBg:'bg-neutral-700 text-neutral-300',  level:82, category:'DevOps',    group:'devops',   tags:['Linux','cPanel','Nginx','Grafana'] },
        { name:'CNN / Python',  faIcon:['fas','brain'],  iconBg:'bg-pink-900/50 text-pink-400',     level:80, category:'AI/ML',     group:'ai',       tags:['TensorFlow','Image Classification','Plant Disease'] }
      ],
      tools: [
        { name:'Git',         faIcon:['fab','git-alt'] },
        { name:'Postman',     faIcon:['fas','wrench'] },
        { name:'Figma',       faIcon:['fas','magnifying-glass'] },
        { name:'Grafana',     faIcon:['fas','chart-line'] },
        { name:'Mifos',       faIcon:['fas','database'] },
        { name:'Moodle',      faIcon:['fas','book-open'] },
        { name:'Electron',    faIcon:['fas','cube'] },
        { name:'Swing',       faIcon:['fas','cube'] },
        { name:'AWS',         faIcon:['fab','aws'] },
        { name:'CyberSource', faIcon:['fas','shield-halved'] },
        { name:'ActiveMQ',    faIcon:['fas','network-wired'] },
        { name:'cPanel',      faIcon:['fas','server'] }
      ]
    }
  },
  computed: {
    filteredSkills() {
      return this.activeCategory === 'all'
        ? this.skills
        : this.skills.filter(s => s.group === this.activeCategory)
    }
  },
  mounted() {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => { this.animate = true }, 200); io.disconnect() }
    }, { threshold: 0.1 })
    io.observe(this.$el)
  }
}
</script>

<style scoped>
.skill-card-enter-active { transition: all 0.45s cubic-bezier(0.34,1.4,0.64,1); }
.skill-card-leave-active  { transition: all 0.2s ease; }
.skill-card-enter-from    { opacity:0; transform:translateX(-28px) scale(0.95); }
.skill-card-leave-to      { opacity:0; transform:scale(0.9); }
</style>
