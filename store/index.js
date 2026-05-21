import Vue from 'vue'
import Vuex from 'vuex'
import createPersistedState from 'vuex-persistedstate'
Vue.use(Vuex)
import {
	userInfo
} from "@/static/js/api"

// 创建一个 store
const store = new Vuex.Store({
	// (1)初始 state 对象
	state: {
		info: "",
		loaction: {
			lat: "",
			lng: "",
			province: "定位中"
		}
	},
	mutations: {
		setLoaction(state, value) {
			state.loaction = value
		},
		setInfo(state, value) {
			state.info = value;
		}
	},
	actions: {
		// 获取用户信息
		getUserInfo(context) {
			return new Promise((resolve, reject) => {
				userInfo().then(res => {
					console.log(res, "用户信息")
					context.commit('setInfo', res.data)
					resolve(res.data);
				}, err => {
					reject(err);
				})
			})
		},
		// 获取定位信息
		setLoaction({
			commit
		}, value) {
			commit('setLoaction', value)
		}
	},
	plugins: [
		// 可以有多个持久化实例  
		createPersistedState({
			storage: { // 存储方式定义  
				getItem: (key) => uni.getStorageSync(key), // 获取  
				setItem: (key, value) => uni.setStorageSync(key, value), // 存储  
				removeItem: (key) => uni.removeStorageSync(key) // 删除  
			}
		})
	]
})

// 导出该模块:以便其他文件可对其进行使用
export default store
