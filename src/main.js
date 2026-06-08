import { createApp } from 'vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// Solid icons
import {
  faLocationDot, faPhone, faEnvelope, faCode, faBriefcase,
  faGraduationCap, faLaptopCode, faMobile, faServer, faDatabase,
  faShieldHalved, faRocket, faStar, faArrowRight, faArrowUp,
  faDownload, faBars, faXmark, faCheck, faChevronDown,
  faBrain, faLeaf, faGlobe, faUsers, faChartLine, faTerminal,
  faCube, faGear, faPaperPlane, faCircleCheck, faCertificate,
  faHandshake, faLightbulb, faBookOpen, faMicroscope, faFire,
  faNetworkWired, faLayerGroup, faWrench, faMagnifyingGlass
} from '@fortawesome/free-solid-svg-icons'

// Brand icons
import {
  faGithub, faLinkedin, faTelegram, faWhatsapp,
  faVuejs, faNode, faReact, faPython, faDocker,
  faJs, faHtml5, faCss3Alt, faAndroid, faAws, faGitAlt
} from '@fortawesome/free-brands-svg-icons'

library.add(
  faLocationDot, faPhone, faEnvelope, faCode, faBriefcase,
  faGraduationCap, faLaptopCode, faMobile, faServer, faDatabase,
  faShieldHalved, faRocket, faStar, faArrowRight, faArrowUp,
  faDownload, faBars, faXmark, faCheck, faChevronDown,
  faBrain, faLeaf, faGlobe, faUsers, faChartLine, faTerminal,
  faCube, faGear, faPaperPlane, faCircleCheck, faCertificate,
  faHandshake, faLightbulb, faBookOpen, faMicroscope, faFire,
  faNetworkWired, faLayerGroup, faWrench, faMagnifyingGlass,
  faGithub, faLinkedin, faTelegram, faWhatsapp,
  faVuejs, faNode, faReact, faPython, faDocker,
  faJs, faHtml5, faCss3Alt, faAndroid, faAws, faGitAlt
)

import App from './App.vue'
import './assets/main.css'

createApp(App)
  .component('fa-icon', FontAwesomeIcon)
  .mount('#app')
