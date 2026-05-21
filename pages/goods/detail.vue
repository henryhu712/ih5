<template>
	<view class="detail">
		<u-navbar title="商品详情" />
		<block v-if="info!=null">
			<view class="u-rela">
				<u-swiper :list="info.imgs" :current="current" height="750" mode="none" border-radius="0"
					@change="onChange" />
				<view class="indicator">{{current+1}}/{{info.imgs.length}}</view>
			</view>
			<view class="box">
				<view class="title">{{info.name}}</view>
				<view class="u-m-t-10 u-color-4 u-font-600"><text>￥</text><text class="u-font-50">{{info.price}}</text>
				</view>
			</view>
			<u-divider bg-color="#F4F7FA" margin-top="45" fontSize="34" color="#333">商品详情</u-divider>
			<view class="u-p-30">
				<u-parse :html="info.details" />
			</view>
		</block>
	</view>
</template>

<script>
	import {
		goodDetails
	} from "@/static/js/api"
	export default {
		data() {
			return {
				current: 0,
				id: "",
				info: null
			}
		},
		onLoad({
			id
		}) {
			this.id = id;
			this.getDoodDetails();
		},
		methods: {
			getDoodDetails() {
				goodDetails({
					organ_good_id: this.id
				}).then(res => {
					this.info = res.data;
					console.log(this.info, "详情")
				})
			},
			onChange(e) {
				this.current = e;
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
	.detail {
		.indicator {
			position: absolute;
			right: 32rpx;
			bottom: 100rpx;
			width: 97rpx;
			height: 43rpx;
			font-size: 24rpx;
			color: #fff;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 22rpx;
			background: rgba(0, 0, 0, 0.39);
		}

		.box {
			position: relative;
			z-index: 99;
			padding: 30rpx;
			margin: -70rpx 32rpx 0 32rpx;
			background: #fff;
			border-radius: 30rpx;
			border: 1rpx solid #E5E5E5;
			box-shadow: 0px 3rpx 12rpx rgba(22, 119, 185, 0.1);

			.title {
				color: #333;
				font-size: 36rpx;
				font-weight: 600;
			}
		}
	}
</style>
