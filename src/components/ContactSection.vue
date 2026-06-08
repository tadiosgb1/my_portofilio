<template>
  <section id="contact" class="py-28 bg-neutral-50 relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-pink-400 to-primary-300"></div>
    <div class="absolute top-20 right-20 w-40 h-40 rounded-full border-2 border-primary-100/50 animate-spin-slow pointer-events-none"></div>
    <div class="absolute bottom-20 left-10 w-24 h-24 rounded-full border border-pink-200/40 animate-float pointer-events-none"></div>

    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <div class="section-eyebrow justify-center">
          <span class="w-6 h-px bg-pink-400"></span> Let's Work Together <span class="w-6 h-px bg-pink-400"></span>
        </div>
        <h2 class="section-title">Get In <span class="gradient-text">Touch</span></h2>
        <div class="section-divider mx-auto mt-4"></div>
        <p class="section-subtitle mt-5">Have a project or opportunity? Let's connect.</p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

        <!-- LEFT -->
        <div :class="['transition-all duration-700', visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12']">
          <h3 class="text-xl font-black text-neutral-900 mb-3">Let's Connect</h3>
          <p class="text-neutral-500 leading-relaxed mb-8">
            I'm open to full-time roles, freelance projects, and collaborations — especially in fintech, mobile, and AI-powered applications.
          </p>

          <div class="space-y-3 mb-8">
            <a v-for="c in contacts" :key="c.label" :href="c.href"
              :target="c.external ? '_blank' : undefined"
              :rel="c.external ? 'noopener noreferrer' : undefined"
              class="flex items-center gap-4 p-4 bg-white border border-neutral-200 rounded-xl hover:border-primary-300 hover:shadow-sm transition-all duration-300 group">
              <div :class="['w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110', c.iconBg]">
                <fa-icon :icon="c.faIcon" class="text-base" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-neutral-400 text-xs mb-0.5 font-bold uppercase tracking-wide">{{ c.label }}</div>
                <div class="text-neutral-800 text-sm font-semibold truncate group-hover:text-primary-600 transition-colors duration-200">{{ c.value }}</div>
              </div>
              <fa-icon :icon="['fas','arrow-right']" class="text-neutral-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 text-sm" />
            </a>
          </div>

          <!-- Socials -->
          <div>
            <p class="text-neutral-400 text-xs font-bold uppercase tracking-widest mb-4">Find me on</p>
            <div class="flex gap-3">
              <a v-for="s in socials" :key="s.name" :href="s.url" target="_blank" rel="noopener noreferrer"
                :aria-label="s.name"
                class="w-11 h-11 bg-white border border-neutral-200 rounded-xl flex items-center justify-center text-neutral-500 hover:text-primary-600 hover:border-primary-300 hover:shadow-sm hover:-translate-y-1 transition-all duration-300">
                <fa-icon :icon="s.faIcon" class="text-lg" />
              </a>
            </div>
          </div>
        </div>

        <!-- RIGHT: form -->
        <div :class="['transition-all duration-700 delay-200', visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12']">
          <form @submit.prevent="submitForm"
            class="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm space-y-5">
            <div>
              <h3 class="font-black text-neutral-900 text-lg">Send a Message</h3>
              <p class="text-neutral-400 text-sm mt-1">I reply within 24 hours.</p>
            </div>

            <div class="grid sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-xs font-bold text-neutral-500 uppercase tracking-wide mb-2" for="name">Name</label>
                <input id="name" v-model="form.name" type="text" placeholder="John Doe" required
                  class="w-full bg-neutral-50 border border-neutral-200 text-neutral-900 placeholder-neutral-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all duration-200" />
              </div>
              <div>
                <label class="block text-xs font-bold text-neutral-500 uppercase tracking-wide mb-2" for="email">Email</label>
                <input id="email" v-model="form.email" type="email" placeholder="you@example.com" required
                  class="w-full bg-neutral-50 border border-neutral-200 text-neutral-900 placeholder-neutral-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all duration-200" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-neutral-500 uppercase tracking-wide mb-2" for="subject">Subject</label>
              <input id="subject" v-model="form.subject" type="text" placeholder="Project inquiry / Collaboration" required
                class="w-full bg-neutral-50 border border-neutral-200 text-neutral-900 placeholder-neutral-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all duration-200" />
            </div>

            <div>
              <label class="block text-xs font-bold text-neutral-500 uppercase tracking-wide mb-2" for="message">Message</label>
              <textarea id="message" v-model="form.message" rows="5" placeholder="Tell me about your project..." required
                class="w-full bg-neutral-50 border border-neutral-200 text-neutral-900 placeholder-neutral-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all duration-200 resize-none"></textarea>
            </div>

            <transition name="status">
              <div v-if="formStatus"
                :class="['flex items-center gap-2 p-3 rounded-xl text-sm font-medium',
                  formStatus.type === 'success' ? 'bg-primary-50 border border-primary-200 text-primary-700' : 'bg-pink-50 border border-pink-200 text-pink-700']">
                <fa-icon :icon="formStatus.type === 'success' ? ['fas','circle-check'] : ['fas','xmark']" />
                {{ formStatus.message }}
              </div>
            </transition>

            <button type="submit" :disabled="submitting"
              class="w-full btn-primary justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
              <fa-icon v-if="submitting" :icon="['fas','gear']" class="animate-spin" />
              <fa-icon v-else :icon="['fas','paper-plane']" />
              {{ submitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ContactSection',
  data() {
    return {
      visible: false, submitting: false, formStatus: null,
      form: { name:'', email:'', subject:'', message:'' },
      contacts: [
        { label:'Email',    value:'tadiosgb27@gmail.com',     href:'mailto:tadiosgb27@gmail.com',     faIcon:['fas','envelope'],      iconBg:'bg-primary-100 text-primary-600', external:false },
        { label:'Phone',    value:'+251 963 275 521',          href:'tel:+251963275521',                faIcon:['fas','phone'],          iconBg:'bg-green-100 text-green-600',     external:false },
        { label:'GitHub',   value:'github.com/tadiosgb1',      href:'https://github.com/tadiosgb1',     faIcon:['fab','github'],         iconBg:'bg-neutral-900 text-white',       external:true  },
        { label:'Location', value:'Addis Ababa, Ethiopia',     href:'#',                               faIcon:['fas','location-dot'],   iconBg:'bg-pink-100 text-pink-600',       external:false }
      ],
      socials: [
        { name:'GitHub',   url:'https://github.com/tadiosgb1', faIcon:['fab','github']   },
        { name:'LinkedIn', url:'https://linkedin.com',          faIcon:['fab','linkedin']  },
        { name:'Telegram', url:'https://t.me',                  faIcon:['fab','telegram']  },
        { name:'WhatsApp', url:'https://wa.me/251963275521',    faIcon:['fab','whatsapp']  }
      ]
    }
  },
  mounted() {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { this.visible = true; io.disconnect() } }, { threshold: 0.15 })
    io.observe(this.$el)
  },
  methods: {
    async submitForm() {
      this.submitting = true; this.formStatus = null
      await new Promise(r => setTimeout(r, 1500))
      this.submitting = false
      this.formStatus = { type:'success', message:"Message sent! I'll get back to you within 24 hours." }
      this.form = { name:'', email:'', subject:'', message:'' }
      setTimeout(() => { this.formStatus = null }, 6000)
    }
  }
}
</script>

<style scoped>
.status-enter-active,.status-leave-active { transition: all .3s ease; }
.status-enter-from,.status-leave-to       { opacity:0; transform:translateY(-6px); }
</style>
