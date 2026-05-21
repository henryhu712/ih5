<template>
	<view class="pick u-p-32">
		<u-navbar title="确认取货" />
		<view class="box u-p-30">
			<view class="u-font-34 u-font-600">商品信息</view>
			<view class="u-flex good-item">
				<u-image :src="goods.cover" width="160" height="160" border-radius="20">
					<u-loading slot="loading" />
				</u-image>
				<view class="right">
					<view class="">{{goods.name}}</view>
					<view class="u-flex u-row-between">
						<text class="u-color-4">￥{{goods.price}}</text><text>x1</text>
					</view>
				</view>
			</view>
			<view v-if="goods.is_cash==1" class="u-color-3 u-m-t-25">
				<u-icon name="info-circle" />
				<text>检测结果回传至平台可获取返现</text>
			</view>
			<u-line color="#E5E5E5" margin="25rpx 0" />
			<view class="u-text-right u-color-4 u-font-34">小计：￥{{goods.price}}</view>
		</view>
		<view class="u-m-t-70">
			<u-button type="primary" shape="circle" style="height: 90rpx;" throttle-time="0" @click="submit">立即取货
			</u-button>
			<view class="u-color-4 u-m-t-25 u-font-26 u-text-center">注意：为保障您的权益，请到达设备面前后再点击取货。</view>
		</view>
		<u-popup v-model="show" mode="center" width="690" border-radius="30" close-icon-color="#D3D3D3"
			close-icon-size="50" :mask-click-able="false">
			<view class="u-text-center u-m-t-30 u-font-34">取货成功</view>
			<view class=" u-p-l-60 u-p-r-60">
				<view class="u-color-3 u-p-t-74 u-p-b-74 u-text-center">
					商品已出仓，请及时拿去！
				</view>
				<view class="u-p-b-62">
					<u-button type="primary" style="height: 90rpx;" shape="circle" throttle-time="0" @click="goHome">确定
					</u-button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		goodShipment
	} from "@/static/js/api"
	export default {
		data() {
			return {
				show: false,
				goods: "",
				out_trade_no: ""
			}
		},
		onLoad({
			out_trade_no
		}) {
			this.out_trade_no = out_trade_no
			this.goods = JSON.parse(uni.getStorageSync("goodsInfo"))
		},
		methods: {
			submit() {
				uni.showLoading({
					title: "出货中",
					mask: true
				})
				goodShipment({
					out_trade_no: this.out_trade_no
				}).then(res => {
					this.show = true
					uni.hideLoading()
				}, err => {
					uni.hideLoading()
				})
			},
			goHome() {
				uni.switchTab({
					url: "/pages/index/index"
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
	.box {
		border-radius: 30rpx;
		background: #ffffff;
		box-shadow: 0 3rpx 12rpx rgba(22, 119, 185, 0.1);


		.good-item {
			margin-top: 30rpx;

			.right {
				flex: 1;
				margin-left: 20rpx;
				height: 160rpx;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
			}
		}
	}
</style>
