<template>
	<view class="check-point">
		<u-navbar title="附近检查点" back-icon-color="#fff" title-color="#fff" :background="bg" :border-bottom="false" />
		<view class="u-flex u-p-32 u-color-2">
			<image class="address-icon" src="/static/images/address.svg" />
			<text class="u-m-l-10 u-p-r-32">{{loaction.province}}</text>
			<u-search v-model="params.sreach_key" placeholder="输入检测点名称" :action-style="as" @custom="search" />
		</view>
		<view class="box">
			<block v-for="(item,index) in list" :key="index">
				<view class="item" @click="goDetail(item.id)">
					<view class="u-flex u-row-between">
						<view class="u-font-32 u-font-600 u-line-1 u-flex-1">{{item.name}}</view>
						<view class="u-color-3 u-font-26 u-m-l-40">距离{{item.distance}}</view>
					</view>
					<view class="u-flex u-m-t-20 u-m-b-20">
						<u-icon name="/static/images/phone.svg" size="36" />
						<view class="u-color-1">{{item.tell}}</view>
					</view>
					<view class="u-flex u-row-between">
						<view class="u-flex">
							<u-icon name="/static/images/address-1.svg" size="36" />
							<text style="width:380rpx;" class="u-color-1 u-line-1">{{item.address}}</text>
						</view>
						<view class="u-flex u-row-right u-m-l-42">
							<text class="u-color-5 u-m-r-10" @click.stop="openLocation(item)">到这儿去</text>
							<u-icon name="/static/images/location-1.svg" size="36" />
						</view>
					</view>
				</view>
			</block>
			<u-loadmore :status="status" :icon-type="iconType" :load-text="loadText" margin-top="30" />
		</view>
	</view>
</template>

<script>
	import {
		detectionList
	} from "@/static/js/api"
	import {
		mapState
	} from "vuex"
	export default {
		data() {
			return {

				status: 'loading',
				iconType: 'flower',
				loadText: {
					loadmore: '上拉加载更多',
					loading: '努力加载中',
					nomore: '实在没有了'
				},
				bg: {
					background: "rgba(68,137,241,0)"
				},
				list: [],
				as: {
					color: "#fff"
				},
				params: {
					page: 1,
					lat: "",
					lng: "",
					sreach_key: ""
				},
			}
		},
		computed: {
			...mapState({
				loaction: state => state.loaction
			})
		},
		onPageScroll(e) {
			this.bg.background = `rgba(68,137,241,${e.scrollTop/100})`
		},
		onLoad() {
			this.getList()

		},
		onReachBottom() {
			this.getList()
		},
		methods: {
			search(e) {
				this.status = "loading"
				this.params.page = 1
				this.list = [];
				this.getList();
			},
			openLocation(e) {
				uni.openLocation({
					name: e.name,
					address: e.address,
					latitude: parseFloat(e.lat),
					longitude: parseFloat(e.lng)
				})
			},
			getList() {
				if (this.status == "nomore") return
				this.status = "loading"
				this.params.lat = this.loaction.lat
				this.params.lng = this.loaction.lng
				detectionList(this.params).then(res => {
					let {
						data,
						meta
					} = res.data
					this.list = [...this.list, ...data]
					let {
						current_page,
						total_pages
					} = meta.pagination
					if (current_page == total_pages) {
						this.status = "nomore"
					} else {
						this.params.page++
						this.status = "loadmore"
					}
				})
			},
			goDetail(id) {
				uni.navigateTo({
					url: "/pages/check-point/detail?id=" + id
				})
			}
		}
	}
</script>

<style>
	page {
		background: #F4F7FA;
	}
</style>

<style lang="scss" scoped>
	.check-point {
		width: 100%;
		height: 329rpx;
		background-image: url(../../static/images/user-bg.svg);

		.address-icon {
			width: 30rpx;
			height: 36rpx;
		}

		.box {
			padding: 32rpx;
			background: #F4F7FA;
			border-radius: 50rpx 50rpx 0 0;

			.item {
				padding: 32rpx;
				margin-bottom: 20rpx;
				background: #fff;
				border-radius: 30rpx;
			}
		}
	}
</style>
