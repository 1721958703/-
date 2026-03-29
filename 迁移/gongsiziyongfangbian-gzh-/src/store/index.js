import createPersistedState from "vuex-persistedstate"
import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)
import user from './modules/user'
import pro from './modules/pro'
export default new Vuex.Store({
  modules: {
    user,
    pro
  },
  // plugins: [createPersistedState()], //默认 localstorage
plugins: [createPersistedState({

  storage:window.sessionStorage

})]
})
