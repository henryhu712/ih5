import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import store from './store'
import uView from 'uview-ui'
import pubSub from 'pubsub-js'
import {
	VueJsonp
} from 'vue-jsonp'

Vue.use(VueJsonp)
Vue.use(uView)
Vue.config.productionTip = false
Vue.prototype.$store = store
Vue.prototype.$pubSub = pubSub
App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif
