<template>
	<view class="auth">
	</view>
</template>

<script>
	import {
		getUrlCode
	} from "@/static/js/utils"
	import {
		config
	} from "@/static/js/config"
	import {
		mapActions
	} from "vuex"
	import {
		authorization
	} from "@/static/js/api"
	export default {
		data() {
			return {
				code: "",
				state: ""
			}
		},
		onLoad() {
			this.code = getUrlCode("code")
			if (!this.code) {
				this.getCode()
			} else {
				this.auth()
			}
		},
		onShow() {
			this.organ_id = getUrlCode("organ_id")
			if (this.organ_id) {
				sessionStorage.setItem("organId", this.organ_id)
			}
		},
		methods: {
			...mapActions(['getUserInfo']),
			async auth() {
				let res = await authorization({
					code: this.code,
					organ_id: sessionStorage.getItem("organId")
				})
				console.log(res, "授权信息")
				uni.setStorageSync("token", res.data.access_token)
				let res1 = await this.getUserInfo()
				window.location.replace('/pages/index/index')
			},
			// 获取code
			async getCode() {
				let base_url = "https://open.weixin.qq.com/connect/oauth2/authorize"
				let redirect_uri = encodeURIComponent(location.href)
				window.location.href =
					`${base_url}?appid=${config.appId}&redirect_uri=${redirect_uri}&response_type=code&scope=snsapi_userinfo&state=${sessionStorage.getItem("organId")}#wechat_redirect`
			}
		}
	}
</script>

<style>
</style>
