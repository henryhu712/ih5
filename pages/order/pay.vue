<template>
	<view class="pay">
		<u-navbar title="订单支付" />
		<view class="box u-font-600">
			<text class="u-font-34">订单金额</text>
			<text class="">￥{{info.price}}</text>
		</view>
		<view class="box u-font-600">
			<view class="u-flex">
				<u-icon name="/static/images/wx-pay.svg" size="55" />
				<text class="u-font-34 u-m-l-10">微信支付</text>
			</view>
			<u-icon name="/static/images/select.svg" size="46" />
		</view>
		<view class="u-p-l-32 u-p-r-32" style="padding-top: 140rpx;">
			<u-button type="primary" :loading="loading" shape="circle" style="height: 90rpx;" throttle-time="0"
				@click="sumbit">确认支付
			</u-button>
		</view>
	</view>
</template>

<script>
	import {
		wechatPay,
		jssdkConfig
	} from "@/static/js/api"
	const wx = require('jweixin-module')
	export default {
		data() {
			return {
				info: "",
				loading: false,
				out_trade_no: ""
			}
		},
		onLoad({
			out_trade_no
		}) {
			if (out_trade_no) this.out_trade_no = out_trade_no
			this.info = uni.getStorageSync("order")
			jssdkConfig({
				page_url: window.location.href
			}).then(res => {
				console.log(res, "res")
				let {
					appId,
					nonceStr,
					signature,
					timestamp
				} = res.data
				wx.config({
					debug: false,
					appId: appId,
					timestamp: timestamp,
					nonceStr: nonceStr,
					signature: signature,
					jsApiList: ['chooseWXPay']
				})
			})
		},
		methods: {
			sumbit() {
				let data = {};
				if (this.out_trade_no) {
					data.out_trade_no = this.out_trade_no
				} else {
					data = this.info
				}
				try {
					wechatPay(data).then(res => {
						uni.showLoading({
							title: "支付中"
						})
						var out_trade_no = res.data.out_trade_no
						wx.chooseWXPay({
							timestamp: res.data.timeStamp,
							nonceStr: res.data.nonceStr, // 支付签名随机串，不长于 32 位
							package: res.data.package, // 统一支付接口返回的prepay_id参数值，提交格式如：prepay_id=\*\*\*）
							signType: res.data.signType, // 微信支付V3的传入RSA,微信支付V2的传入格式与V2统一下单的签名格式保持一致
							paySign: res.data.paySign, // 支付签名
							success: function(res) {
								// 支付成功后的回调函数
								uni.hideLoading()
								uni.redirectTo({
									url: "/pages/order/result?out_trade_no=" + out_trade_no
								})
							},
							cancel: function(r) {
								uni.hideLoading()
								uni.showToast({
									title: "取消支付",
									icon: "none"
								})
								uni.redirectTo({
									url: "/pages/user/order"
								})
							},
							fail: function(res) {
								uni.showToast({
									title: "支付失败",
									icon: "none"
								})
								uni.hideLoading()
							}
						});
					})
				} catch (e) {
					uni.showToast({
						title: "支付失败",
						icon: "none"
					})
					uni.hideLoading()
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
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 32rpx;
		padding: 30rpx;
		background: #fff;
		border-radius: 30rpx;
	}
</style>
