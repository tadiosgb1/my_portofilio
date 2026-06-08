<template>
  <nav :class="[
    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
    scrolled ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-sm' : 'bg-transparent'
  ]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">

        <!-- Logo -->
        <button @click="$emit('navigate','home')" class="flex items-center gap-2.5 group">
          <!-- Profile photo with green ring -->
          <div class="relative w-9 h-9 flex-shrink-0">
            <div class="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-400 to-pink-400 p-[2px] group-hover:scale-105 transition-transform duration-300 shadow-sm group-hover:shadow-md">
              <img
                src="../assets/profile.jpg"
                alt="Tadesse Gebremicheal Berhe"
                class="w-full h-full rounded-[10px] object-cover object-top"
              />
            </div>
          </div>
          <span class="font-black text-neutral-900 hidden sm:block tracking-tight group-hover:text-primary-600 transition-colors duration-200">
            Tadesse<span class="text-primary-500">.</span>dev
          </span>
        </button>

        <!-- Desktop nav -->
        <div class="hidden md:flex items-center gap-1">
          <button v-for="item in navItems" :key="item.id"
            @click="$emit('navigate', item.id)"
            :class="[
              'relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 group',
              activeSection === item.id ? 'text-primary-600' : 'text-neutral-500 hover:text-neutral-900'
            ]">
            <span class="relative z-10">{{ item.label }}</span>
            <span v-if="activeSection === item.id"
              class="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary-500"></span>
            <span class="absolute inset-0 rounded-xl bg-primary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
          </button>
          <a href="https://t.me/tadiosgb" target="_blank" rel="noopener noreferrer" class="ml-3 btn-primary text-sm py-2 px-5">
            Hire Me
            <fa-icon :icon="['fab','telegram']" class="text-xs" />
          </a>
        </div>

        <!-- Mobile toggle -->
        <button @click="mobileOpen = !mobileOpen"
          class="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-600 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
          aria-label="Toggle menu">
          <fa-icon :icon="['fas', mobileOpen ? 'xmark' : 'bars']" class="text-base" />
        </button>
      </div>
    </div>

    <transition name="dropdown">
      <div v-if="mobileOpen" class="md:hidden bg-white/98 backdrop-blur-md border-b border-neutral-200 shadow-sm">
        <div class="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
          <button v-for="item in navItems" :key="item.id" @click="navigate(item.id)"
            :class="[
              'w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200',
              activeSection === item.id ? 'bg-primary-50 text-primary-600' : 'text-neutral-600 hover:bg-neutral-50'
            ]">{{ item.label }}</button>
          <a href="https://t.me/tadiosgb" target="_blank" rel="noopener noreferrer" class="mt-2 btn-primary text-sm justify-center">
            Hire Me <fa-icon :icon="['fab','telegram']" class="text-xs" />
          </a>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script>
export default {
  name: 'NavBar',
  emits: ['navigate'],
  props: { activeSection: { type: String, default: 'home' } },
  data() {
    return {
      scrolled: false, mobileOpen: false,
      navItems: [
        { id:'home',label:'Home' }, { id:'about',label:'About' },
        { id:'skills',label:'Skills' }, { id:'experience',label:'Experience' },
        { id:'projects',label:'Projects' }, { id:'contact',label:'Contact' }
      ]
    }
  },
  mounted()       { window.addEventListener('scroll', this.onScroll) },
  beforeUnmount() { window.removeEventListener('scroll', this.onScroll) },
  methods: {
    onScroll()   { this.scrolled = window.scrollY > 20 },
    navigate(id) { this.mobileOpen = false; this.$emit('navigate', id) }
  }
}
</script>

<style scoped>
.dropdown-enter-active,.dropdown-leave-active { transition: all .25s ease; }
.dropdown-enter-from,.dropdown-leave-to       { opacity:0; transform:translateY(-8px); }
</style>
