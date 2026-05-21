<template>
	<view class="detail">
		<u-navbar title="重庆疾控中心" />
		<block v-if="info!=null">
			<u-image :src="info.cover" height="536" width="100%">
				<u-loading slot="loading" />
			</u-image>
			<view class="box">
				<view class="u-font-36 u-font-600">{{info.name}}</view>
				<image class="location-2" src="/static/images/location-2.svg" @click="openLocation" />
				<view class="u-flex u-m-t-30">
					<u-icon name="/static/images/phone.svg" size="36" />
					<text class="u-color-1 u-font-28 u-m-l-10">{{info.tell}}</text>
				</view>
				<view class="u-flex u-m-t-20">
					<u-icon name="/static/images/address-1.svg" size="36" />
					<text class="u-color-1 u-font-28 u-m-l-10">{{info.address}}</text>
				</view>
				<view class="u-m-t-40">
					<u-section title="信息介绍" line-color="#4489F1" font-size="34" :right="false" />
					<u-parse class="u-m-t-20" :html="info.details" />
				</view>
			</view>
		</block>
	</view>
</template>

<script>
	import {
		detectionDetails
	} from "@/static/js/api"
	export default {
		data() {
			return {
				info: null
			}
		},
		onLoad({
			id
		}) {
			this.getDetail(id)
		},
		methods: {
			openLocation(e) {
				uni.openLocation({
					name: this.info.name,
					address: this.info.address,
					latitude: parseFloat(this.info.lat),
					longitude: parseFloat(this.info.lng)
				})
			},
			getDetail(id) {
				detectionDetails({
					detection_id: id
				}).then(res => {
					this.info = res.data;
					console.log(this.info, "1111")
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.detail {
		.box {
			position: relative;
			padding: 30rpx;
			margin-top: -50rpx;
			background: #fff;
			border-radius: 50rpx 50rpx 0 0;

			.location-2 {
				position: absolute;
				right: 25rpx;
				top: -40rpx;
				width: 106rpx;
				height: 106rpx;
			}
		}
	}
</style>
