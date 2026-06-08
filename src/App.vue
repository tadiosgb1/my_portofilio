<template>
  <div class="min-h-screen bg-white">
    <!-- Subtle top-right decoration blob -->
    <div class="fixed top-0 right-0 w-[600px] h-[600px] pointer-events-none z-0 overflow-hidden">
      <div class="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-primary-100/70 to-pink-100/40 blur-3xl"></div>
    </div>
    <div class="fixed bottom-0 left-0 w-[400px] h-[400px] pointer-events-none z-0 overflow-hidden">
      <div class="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-tr from-primary-100/60 to-pink-50/30 blur-3xl"></div>
    </div>

    <NavBar :activeSection="activeSection" @navigate="scrollTo" />

    <main class="relative z-10">
      <HeroSection    id="home"       @navigate="scrollTo" />
      <AboutSection   id="about" />
      <SkillsSection  id="skills" />
      <ExperienceSection id="experience" />
      <ProjectsSection   id="projects" />
      <ContactSection    id="contact" />
    </main>

    <FooterSection @navigate="scrollTo" />

    <!-- Scroll-to-top -->
    <transition name="pop">
      <button
        v-if="showScrollTop"
        @click="scrollToTop"
        class="fixed bottom-8 right-8 z-50 w-12 h-12 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl shadow-green-md flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-green-lg"
        aria-label="Scroll to top"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
        </svg>
      </button>
    </transition>
  </div>
</template>

<script>
import NavBar          from './components/NavBar.vue'
import HeroSection     from './components/HeroSection.vue'
import AboutSection    from './components/AboutSection.vue'
import SkillsSection   from './components/SkillsSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ContactSection  from './components/ContactSection.vue'
import FooterSection   from './components/FooterSection.vue'

export default {
  name: 'App',
  components: { NavBar, HeroSection, AboutSection, SkillsSection, ExperienceSection, ProjectsSection, ContactSection, FooterSection },
  data() {
    return { activeSection: 'home', showScrollTop: false }
  },
  mounted()        { window.addEventListener('scroll', this.handleScroll); this.handleScroll() },
  beforeUnmount()  { window.removeEventListener('scroll', this.handleScroll) },
  methods: {
    handleScroll() {
      this.showScrollTop = window.scrollY > 400
      const sections = ['home','about','skills','experience','projects','contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= window.scrollY + 120) { this.activeSection = sections[i]; break }
      }
    },
    scrollTo(section) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }
}
</script>

<style scoped>
.pop-enter-active, .pop-leave-active { transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1); }
.pop-enter-from, .pop-leave-to       { opacity: 0; transform: scale(0.5) translateY(10px); }
</style>
