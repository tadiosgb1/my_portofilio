<template>
  <section id="projects" class="py-28 bg-white relative overflow-hidden">
    <div class="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-primary-400 via-pink-400 to-primary-300"></div>
    <div class="absolute inset-0 bg-grid-light opacity-60 pointer-events-none"></div>

    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <div class="section-eyebrow justify-center">
          <span class="w-6 h-px bg-primary-400"></span> What I've Built <span class="w-6 h-px bg-primary-400"></span>
        </div>
        <h2 class="section-title">Featured <span class="gradient-text">Projects</span></h2>
        <div class="section-divider mx-auto mt-4"></div>
        <p class="section-subtitle mt-4">Real work delivered across fintech, AI, mobile, and enterprise platforms.</p>
      </div>

      <!-- Filter -->
      <div class="flex flex-wrap justify-center gap-2 mb-10">
        <button v-for="f in filters" :key="f.id" @click="activeFilter = f.id"
          :class="[
            'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-300',
            activeFilter === f.id
              ? 'bg-primary-500 border-primary-500 text-white shadow-sm'
              : 'bg-white border-neutral-200 text-neutral-500 hover:border-primary-300 hover:text-primary-600'
          ]">
          <fa-icon :icon="f.faIcon" class="text-xs" />
          {{ f.label }}
        </button>
      </div>

      <!-- Grid -->
      <transition-group tag="div" name="project-grid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(p, i) in filteredProjects" :key="p.title"
          class="group bg-[#1a1a2e] border border-[#2d2d4e] rounded-2xl overflow-hidden transition-all duration-400 cursor-default"
          :style="{
            transitionDelay: i*60+'ms',
            '--hover-border': 'rgba(34,197,94,0.45)',
          }"
          @mouseenter="hoveredProject = p.title"
          @mouseleave="hoveredProject = null"
          :class="hoveredProject === p.title ? 'project-glow -translate-y-2' : ''">

          <!-- Banner — dark editor header like the image -->
          <div :class="['relative h-44 overflow-hidden', p.gradient]">
            <div class="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors duration-300"></div>
            <!-- code snippet overlay -->
            <div class="absolute inset-0 font-mono text-[10px] leading-5 text-white/20 p-4 overflow-hidden select-none pointer-events-none">
              <div v-for="line in p.codeLines" :key="line">{{ line }}</div>
            </div>
            <!-- badges top -->
            <div class="absolute top-3 left-3 right-3 flex items-center justify-between">
              <div class="flex items-center gap-1.5 px-2.5 py-1 bg-black/40 backdrop-blur-sm rounded-full text-[11px] text-white font-bold">
                <fa-icon :icon="p.faIcon" class="text-xs" />
                {{ p.category }}
              </div>
              <span v-if="p.featured" class="px-2.5 py-1 bg-primary-500/90 rounded-full text-[11px] text-white font-bold flex items-center gap-1">
                <fa-icon :icon="['fas','star']" class="text-[10px]" /> Featured
              </span>
            </div>
            <!-- title bottom -->
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 class="font-black text-white text-base group-hover:text-primary-300 transition-colors duration-200">{{ p.title }}</h3>
            </div>
          </div>

          <!-- Content -->
          <div class="p-5">
            <p class="text-[#8b949e] text-sm leading-relaxed mb-4 line-clamp-2">{{ p.description }}</p>

            <!-- Metrics -->
            <div v-if="p.metrics" class="grid grid-cols-3 gap-2 mb-4 p-3 bg-[#0d1117] rounded-xl border border-[#21262d]">
              <div v-for="m in p.metrics" :key="m.label" class="text-center">
                <div class="font-black text-sm text-primary-400">{{ m.value }}</div>
                <div class="text-[#8b949e] text-[10px]">{{ m.label }}</div>
              </div>
            </div>

            <!-- Screenshot placeholder / note -->
            <div v-if="p.hasScreenshot" class="mb-4 p-3 bg-[#0d1117] border border-primary-700/30 rounded-xl flex items-center gap-2 text-xs text-primary-400">
              <fa-icon :icon="['fas','magnifying-glass']" />
              <span>Screenshots coming soon</span>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5 mb-4">
              <span v-for="t in p.tech" :key="t" class="tag-dark">{{ t }}</span>
            </div>

            <!-- Links -->
            <div class="flex gap-3 pt-3 border-t border-[#2d2d4e]">
              <a v-if="p.demo" :href="p.demo" target="_blank" rel="noopener noreferrer"
                class="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-primary-400 hover:text-primary-300 rounded-lg hover:bg-primary-900/30 transition-all duration-200">
                <fa-icon :icon="['fas','globe']" class="text-xs" /> Live Demo
              </a>
              <a v-if="p.github" :href="p.github" target="_blank" rel="noopener noreferrer"
                class="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#8b949e] hover:text-white rounded-lg hover:bg-[#2d2d4e] transition-all duration-200">
                <fa-icon :icon="['fab','github']" class="text-xs" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </transition-group>

      <div class="text-center mt-14">
        <a href="https://github.com/tadiosgb1" target="_blank" rel="noopener noreferrer" class="btn-outline-green">
          <fa-icon :icon="['fab','github']" /> View All on GitHub
        </a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProjectsSection',
  data() {
    return {
      activeFilter: 'all',
      hoveredProject: null,
      filters: [
        { id:'all',     label:'All',        faIcon:['fas','layer-group'] },
        { id:'ai',      label:'AI / CNN',   faIcon:['fas','brain'] },
        { id:'fintech', label:'FinTech',    faIcon:['fas','shield-halved'] },
        { id:'mobile',  label:'Mobile',     faIcon:['fas','mobile'] },
        { id:'web',     label:'Web',        faIcon:['fas','globe'] }
      ],
      projects: [
        {
          title: 'AI Plant Disease Detection (CNN)',
          faIcon: ['fas','brain'],
          category: 'AI / Research',
          gradient: 'bg-gradient-to-br from-[#1a1a2e] to-[#16213e]',
          featured: true,
          hasScreenshot: true,
          description: 'Final-year thesis project: CNN-based automatic early detection of plant diseases in indigenous Ethiopian plants (Fig/Cactus). Built using Python & TensorFlow for agricultural productivity.',
          codeLines: ['model = Sequential()', 'model.add(Conv2D(32,(3,3),activation="relu"))', 'model.add(MaxPooling2D())', 'model.fit(train_data, epochs=50)', 'accuracy = model.evaluate(test)'],
          metrics: [{ value:'CNN', label:'Architecture' }, { value:'Python', label:'Language' }, { value:'3.97', label:'GPA' }],
          tech: ['Python','TensorFlow','CNN','Image Classification','OpenCV'],
          tags: ['ai'], demo: null, github: 'https://github.com/tadiosgb1'
        },
        {
          title: 'Digital Banking Platform',
          faIcon: ['fas','shield-halved'],
          category: 'FinTech',
          gradient: 'bg-gradient-to-br from-primary-900 to-[#0d2818]',
          featured: true,
          hasScreenshot: true,
          description: 'Mobile banking & digital platform at Wegagen Bank. Includes CyberSource payment integration, remittance system, ATM locator, and cron-based automated reporting.',
          codeLines: ['router.post("/transfer", auth, async(req,res)=>{', '  const tx = await bank.transfer(req.body);', '  await report.log(tx);', '  res.json(tx);', '})'],
          metrics: [{ value:'Wegagen', label:'Bank' }, { value:'Live', label:'Production' }, { value:'FinTech', label:'Domain' }],
          tech: ['Vue.js','Node.js','Flutter','CyberSource','WSO2','REST API'],
          tags: ['fintech','web','mobile'], demo: null, github: null
        },
        {
          title: 'Crime Notifier System',
          faIcon: ['fas','magnifying-glass'],
          category: 'Web App',
          gradient: 'bg-gradient-to-br from-[#2d1b69] to-[#1a0a3d]',
          featured: false,
          hasScreenshot: true,
          description: 'Crime reporting and notification web platform enabling community-based incident reporting with real-time alerts and admin dashboard.',
          codeLines: ['socket.on("crime", (data)=>{', '  notify.broadcast(data);', '  db.save(data);', '})'],
          metrics: null,
          tech: ['Vue.js','Node.js','Socket.io','MongoDB'],
          tags: ['web'], demo: null, github: 'https://github.com/tadiosgb1'
        },
        {
          title: 'Expense Calculator (Flutter)',
          faIcon: ['fas','mobile'],
          category: 'Mobile',
          gradient: 'bg-gradient-to-br from-[#1a2e1a] to-[#0d1a0d]',
          featured: false,
          hasScreenshot: true,
          description: 'Cross-platform mobile expense tracking app built with Flutter. Features budget tracking, category management, and visual reports.',
          codeLines: ['Widget build(context) {', '  return ExpenseList(', '    items: _expenses,', '    onAdd: _addExpense,', '  );', '}'],
          metrics: null,
          tech: ['Flutter','Dart','SQLite','Android','iOS'],
          tags: ['mobile'], demo: null, github: 'https://github.com/tadiosgb1'
        },
        {
          title: 'Job Portal System',
          faIcon: ['fas','briefcase'],
          category: 'Web App',
          gradient: 'bg-gradient-to-br from-[#2e1a00] to-[#1a0f00]',
          featured: false,
          hasScreenshot: true,
          description: 'Full-featured job portal with employer/candidate dashboards, job posting, application tracking, and real-time notifications.',
          codeLines: ['GET /api/jobs?category=tech', 'POST /api/apply { jobId, resume }', 'PATCH /api/status { status }'],
          metrics: null,
          tech: ['Vue.js','Node.js','PostgreSQL','REST API'],
          tags: ['web'], demo: null, github: 'https://github.com/tadiosgb1'
        },
        {
          title: 'Hospital Management System',
          faIcon: ['fas','users'],
          category: 'Enterprise',
          gradient: 'bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1f]',
          featured: false,
          hasScreenshot: true,
          description: 'Full hospital management system with patient records, appointment scheduling, billing, inventory, and staff management modules.',
          codeLines: ['patient.admit(room)', 'appointment.schedule(doctor, time)', 'billing.generate(patient)'],
          metrics: null,
          tech: ['Vue.js','Node.js','MySQL','Docker'],
          tags: ['web'], demo: null, github: 'https://github.com/tadiosgb1'
        }
      ]
    }
  },
  computed: {
    filteredProjects() {
      return this.activeFilter === 'all'
        ? this.projects
        : this.projects.filter(p => p.tags.includes(this.activeFilter))
    }
  }
}
</script>

<style scoped>
.project-glow {
  border-color: rgba(34,197,94,0.45) !important;
  box-shadow: 0 0 0 1px rgba(34,197,94,0.15), 0 12px 40px rgba(34,197,94,0.15);
}
.project-grid-enter-active { transition: all 0.45s cubic-bezier(0.34,1.4,0.64,1); }
.project-grid-leave-active  { transition: all 0.2s ease; }
.project-grid-enter-from    { opacity:0; transform:translateY(24px) scale(0.95); }
.project-grid-leave-to      { opacity:0; transform:scale(0.9); }
</style>
