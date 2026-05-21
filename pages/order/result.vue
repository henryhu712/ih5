<template>
	<view class="result u-p-32">
		<u-navbar title="支付结果" />
		<view class="box">
			<u-icon name="/static/images/wx-pay.svg" size="110" />
			<view class="u-m-t-30 u-m-b-20">支付成功</view>
			<view class="u-font-40 u-font-600">￥{{orderInfo.price}}</view>
			<view class="u-m-t-40"><text>可在</text><text class="u-color-5"
					@click="goOrder">【我的订单】</text><text>中查看具体信息</text></view>
		</view>
		<view class="u-m-t-80">
			<u-button type="primary" shape="circle" throttle-time="0" @click="goPick">确定</u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderInfo: "",
				out_trade_no: ""
			}
		},
		onLoad({
			out_trade_no
		}) {
			this.orderInfo = uni.getStorageSync("order")
			this.out_trade_no = out_trade_no
			console.log(this.orderInfo)
		},
		methods: {
			goOrder() {
				uni.redirectTo({
					url: "/pages/user/order"
				})
			},
			goPick() {
				if (this.orderInfo.type == "1") {
					uni.switchTab({
						url: "/pages/index/index"
					})
				} else {
					uni.redirectTo({
						url: "/pages/order/pick?out_trade_no=" + this.out_trade_no
					})
				}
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
		padding: 100rpx 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background: #fff;
		border-radius: 30rpx;
	}
</style>
