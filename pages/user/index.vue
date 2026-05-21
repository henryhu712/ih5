<template>
	<view v-if="info!=null" class="user">
		<view class="u-p-40 u-flex">
			<u-avatar size="150" :src="info.avatar" />
			<view class="u-font-40 u-m-l-20 u-color-2">{{info.nickname}}</view>
		</view>
		<view class="box">
			<view class="nav">
				<block v-for="(item,index) in navs" :key="index">
					<navigator :url="item.url" class="nav-item">
						<u-icon :name="item.icon" size="104" />
						<view class="u-m-l-20 u-m-t-10">
							<view class="u-font-600">{{item.title}}</view>
							<view class="u-font-26 u-color-1">{{item.label}}{{item.count}}</view>
						</view>
					</navigator>
				</block>
			</view>
			<navigator url="/pages/user/risk">
				<image class="nav-7" src="/static/images/nav-7.svg" />
			</navigator>
		</view>
	</view>
</template>

<script>
	import {
		userInfo
	} from "@/static/js/api"
	export default {
		data() {
			return {
				info: null,
				navs: [{
					title: "我的订单",
					label: "订单数量：",
					count: 0,
					url: "/pages/user/order",
					icon: "/static/images/nav-5.svg"
				}, {
					title: "地址管理",
					label: "常用地址：",
					count: 0,
					url: "/pages/address/index",
					icon: "/static/images/nav-6.svg"
				}]
			}
		},
		onShow() {
			this.getUserInfo()
		},
		methods: {
			getUserInfo() {
				userInfo().then(res => {
					this.info = res.data
					this.navs[0].count = res.data.order_count
					this.navs[1].count = res.data.address_count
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
	.user {
		width: 100wh;
		height: 329rpx;
		background-size: 100% 100%;
		background-image: url(../../static/images/user-bg.svg);

		.box {
			padding: 40rpx 30rpx;
			background: #ffffff;
			border-radius: 50rpx 50rpx 0 0;

			.nav {
				display: flex;
				align-items: center;
				justify-content: space-between;

				.nav-item {
					padding: 20rpx;
					width: 328rpx;
					height: 147rpx;
					border-radius: 30rpx;
					background: #F4F7FA;
					display: flex;
					align-items: center;
					box-sizing: border-box;
				}
			}

			.nav-7 {
				margin-top: 20rpx;
				width: 100%;
				height: 130rpx;
			}
		}
	}
</style>
