<script>
	import mapSdk from '@/static/js/qqmap-wx-jssdk.min'
	import {
		config
	} from '@/static/js/config'
	import {
		mapActions
	} from "vuex"
	export default {
		onLaunch: function() {
			this.getUserInfo()
			let qqMap = new mapSdk({
				key: config.tx_map_key,
				vm: this
			})
			uni.getLocation({
				type: 'gcj02',
				success: (res) => {
					qqMap.reverseGeocoder({
						location: {
							latitude: res.latitude,
							longitude: res.longitude
						},
						success: res => {
							this.setLoaction({
								lat: res.result.location.lat,
								lng: res.result.location.lng,
								province: res.result.ad_info.province
							})
						}
					});
				}
			})

		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		methods: {
			...mapActions(['setLoaction', 'getUserInfo'])
		}
	}
</script>

<style lang="scss">
	@import "uview-ui/index.scss";
</style>
