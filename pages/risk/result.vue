<template>
	<view class="result">
		<u-navbar title="风险评估结果" title-color="#fff" back-icon-color="#fff" immersive :background="bg"
			:border-bottom="false" />
		<view class="bg" />
		<view v-if="level!=''" class="box u-color-1">
			<image class="low" :src="levels[this.level]" />
			<view class="content">
				<block v-if="orient_advise.length>0">
					<view class="u-color-5">定向建议：</view>
					<view class="u-m-b-20">
						<block v-for='(item,index) in orient_advise' :key='index'>
							<text>{{item.orient_advise}}</text>
						</block>
					</view>
				</block>
				<view class="advise">
					<view class="u-color-5">常规建议：</view> {{advise}}
				</view>
			</view>
			<view class="u-m-t-80">
				<u-button v-if="method=='order'" type="primary" shape="circle" :custom-style="cs" throttle-time="0"
					@click="goPay">确定
				</u-button>
				<u-button v-else-if="method=='risk'" type="primary" shape="circle" :custom-style="cs" throttle-time="0"
					@click="goAnswer">
					查看题目信息
				</u-button>
				<u-button v-else type="primary" shape="circle" :custom-style="cs" throttle-time="0" @click="goHome">确定
				</u-button>
			</view>
			<view style="height: 80rpx;" />
		</view>
	</view>
</template>

<script>
	import {
		adviseDetails
	} from "@/static/js/api";
	export default {
		data() {
			return {
				level: "",
				levels: {
					"高": "../../static/images/high.svg",
					"中": "../../static/images/center.svg",
					"低": "../../static/images/low.svg",
					"几乎没有": "../../static/images/low.svg",
				},
				cs: {
					height: "90rpx",
					backgroundColor: "#4489F1"
				},
				id: "",
				method: "",
				advise: null,
				orient_advise: [],
				bg: {
					background: "rgba(68,137,241,0)"
				}
			}
		},
		onPageScroll(e) {
			this.bg.background = `rgba(68,137,241,${e.scrollTop/100})`
		},
		onLoad({
			id,
			method
		}) {
			this.id = id;
			this.method = method;
			this.getDetail();
		},
		methods: {
			goPay() {
				uni.redirectTo({
					url: "/pages/order/pay"
				})
			},
			goAnswer() {
				uni.navigateTo({
					url: "/pages/risk/answer?id=" + this.id
				})
			},
			goHome() {
				uni.switchTab({
					url: "/pages/index/index"
				})
			},
			getDetail() {
				adviseDetails(this.id).then(res => {
					console.log(res, "111")
					this.advise = res.data.advise;
					this.orient_advise = res.data.orient_advise;
					this.level = res.data.level;
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.bg {
		width: 100%;
		height: 385rpx;
		background-size: 100% 100%;
		background-image: url(../../static/images/result-bg.png);
	}

	.box {
		position: relative;
		margin-top: -50rpx;
		padding: 0 48rpx;
		background: #fff;
		line-height: 50rpx;
		text-align: justify;
		border-radius: 50rpx 50rpx 0 0;

		.content {
			white-space: pre-wrap;
		}

		.low {
			width: 354rpx;
			height: 354rpx;
			margin-top: -160rpx;
			margin-left: 154rpx;
		}
	}
</style>
