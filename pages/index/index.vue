<template>
	<view class="">
		<u-navbar :is-back="false" :border-bottom="false" is-fixed :background="{}">
			<view class="u-flex-1 u-m-t-26">
				<view class="u-flex u-p-l-30 u-p-r-30">
					<image class="address-icon" src="/static/images/address.svg" />
					<text class="u-m-l-10 u-color-2">{{loaction.province}}</text>
					<navigator class="u-flex-1 u-m-l-32" url="/pages/check-point/index">
						<u-search placeholder="点击搜索附近检测点、治疗点" disabled :show-action="false" />
					</navigator>
				</view>
			</view>
		</u-navbar>
		<image class="header-img" src="/static/images/img.png" />
		<view class="u-p-30" style="background: #fff;">
			<u-swiper :list="list" height="430" border-radius="30" />
			<view class="nav">
				<block v-for="(item,index) in navs" :key="index">
					<view class="nav-item" @click="onNav(item.url,item.method)">
						<u-icon :name="item.icon" size="74" />
						<view class="">{{item.title}}</view>
					</view>
				</block>
			</view>
		</view>
		<view style="margin-top: 0.4rem;">
			<u-popup v-model="selectOrganShow" mode="center" border-radius="8" length="75%" height="80%" :closeable="true">
				<view>
					<u-alert-tips style="border: none;" type="error" title="如选择邮寄方式，请关闭此弹窗"></u-alert-tips>
				</view>
				<view>
					<u-cell-group title="请选择具体的取货点">
						<u-cell-item icon="map" v-for="(item,index) in organSelectOptions" :title="item.title"
							:index="index" @click="selectDeviceOrgan"></u-cell-item>
					</u-cell-group>
				</view>
			</u-popup>
			<u-button v-if="selectOrganButtonShow" @click="selectOrganShow = true" shape="circle">切换学校</u-button>
		</view>
		<view class="line" />
		<view class="box">
			<view class="desc">
				<view class="u-p-40 u-font-34 u-text-center u-font-600">流程说明</view>
				<view class="u-p-l-30 u-p-r-30">
					<view class="u-color-1 u-m-b-10">①. 点击“i自检（试剂申领）”，弹出品种选择，进行申领；</view>
					<view class="u-color-1 u-m-b-10">②. 上传检测结果退还押金或者获得随机红包奖励；</view>
					<view class="u-color-1">③. 如需获得更多服务，请点击“风险评估、问卷调查”等模块。</view>
					<!-- <view class="u-color-1">④. 客服电话：010-64377618</view>
				<view class="u-color-1 u-m-l-44">邮箱：office_gw@163.com<br/>QQ：1395065742</view> -->
				</view>
			</view>
			<view class="official-account" @click="showImage(officialAccountImgUrl)">
				<view class="text">如需客服请关注公众号</view>
				<view class="img">
					<image :src="officialAccountImgUrl"></image>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		userInfo
	} from "@/static/js/api"
	import {
		mapState
	} from "vuex"
	import {
		request
	} from "@/static/js/http"

	export default {
		data() {
			return {
				navs: [{
					title: "i自检（试剂申领）",
					icon: "/static/images/nav-1.svg",
					url: "/pages/goods/index"
				}, {
					title: "风险评估",
					icon: "/static/images/nav-2.svg",
					url: "/pages/risk/index"
				}, {
					title: "问卷调查",
					method: "link",
					icon: "/static/images/nav-3.svg"
				}, {
					title: "结果回传",
					icon: "/static/images/nav-4.svg",
					url: "/pages/result/index"
				}],
				list: [{
					image: '/static/images/banner.png'
				}],
				question_url: "",
				selectOrganButtonShow: false,
				selectOrganShow: false,
				organSelectOptions: [],
				officialAccountImgUrl: '../../static/images/official_account.jpg'
			}
		},
		computed: {
			...mapState({
				loaction: state => state.loaction
			})
		},
		onLoad() {
			this.getUserInfo()
			this.getSubOrgans()
		},
		methods: {
			onNav(url, method) {
				if (method == "link") {
					window.location.href = this.question_url
				} else {
					uni.navigateTo({
						url
					})
				}
			},
			getUserInfo() {
				userInfo().then(res => {
					this.question_url = res.data.question_url
				})
			},
			getSubOrgans() {
				request({
					url: "/api/deviceOrgans",
					method: "GET",
					data: {
						organ_id: sessionStorage.getItem('organId')
					}
				}).then(res => {
					if (res.data.data.length > 0) {
						this.organSelectOptions = res.data.data
						this.selectOrganShow = true
						this.selectOrganButtonShow = true
					}
				})
			},
			selectDeviceOrgan(index) {
				let selectedOrgan = this.organSelectOptions[index];
				this.selectOrganShow = false
				sessionStorage.setItem('organId', selectedOrgan.id)
				uni.showToast({
					title: "您已切换到「" + selectedOrgan.title + "」",
					icon: "none",
					duration: 2300
				})
			},
			showImage(url) {
				uni.previewImage({
					urls: [url]
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	/deep/ .u-indicator-item-round {
		background-color: #D1E3FF;
	}

	/deep/ .u-indicator-item-round-active {
		background-color: #4489F1 !important;
	}


	.address-icon {
		width: 30rpx;
		height: 36rpx;
	}

	.header-img {
		position: absolute;
		top: -10rpx;
		width: 100%;
	}

	.nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;

		.nav-item {
			width: 336rpx;
			height: 150rpx;
			margin-top: 20rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			border-radius: 30rpx;
			background: #F4F7FA;
		}
	}

	.line {
		height: 70rpx;
		background: #F4F7FA;
	}

	.box {
		background: #ffffff;
		margin: -40rpx 0 40rpx;
		border-radius: 50rpx 50rpx 0 0;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.desc {
			width: 65%;
		}

		.official-account {
			flex: 1;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;

			.text {
				font-size: 24rpx;
				color: #999;
			}

			.img {
				width: 200rpx;
				height: 200rpx;

				image {
					width: 100%;
					height: 100%;
				}

			}

		}
	}
</style>