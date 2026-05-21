<template>
	<view class="risk">
		<u-navbar title="风险评估" />
		<block v-for="(item,index) in list" :key="index">
			<view class="list-item" @click="goResult(item.id)">
				<view class="status" :class="[status[item.level]]">{{item.level}}</view>
				<view class="u-font-32 u-font-600">{{item.name}}</view>
				<!-- 	<view class="u-color-1 u-m-t-20 u-m-b-20">年龄：<text class="u-color-5">30</text></view> -->
				<view class="u-color-3 u-flex u-m-t-20">
					<u-icon class="u-m-r-10" name="calendar" size="36" />{{item.created_at}}
				</view>
			</view>
		</block>
	</view>
</template>

<script>
	import {
		riskRecords
	} from "@/static/js/api"
	export default {
		data() {
			return {
				status: {
					"高": "error",
					"中": "primary",
					"低": "success",
					"几乎没有": "success"
				},
				list: []
			}
		},
		onLoad() {
			this.getList()
		},
		methods: {
			getList() {
				riskRecords().then(res => {
					this.list = res.data.data
				})
			},
			goResult(id) {
				uni.navigateTo({
					url: `/pages/risk/result?id=${id}&method=risk`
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
	.risk {
		padding: 30rpx;

		.list-item {
			position: relative;
			padding: 30rpx;
			background: #fff;
			margin-bottom: 20rpx;
			border-radius: 30rpx;

			.status {
				position: absolute;
				top: 0;
				right: 0;
				padding: 0 20rpx;
				min-width: 140rpx;
				height: 50rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				border-radius: 0 30rpx 0 30rpx;
			}

			.success {
				color: #77C36F;
				background: #DEF8DC;
			}

			.error {
				color: #EF6565;
				background: #FFEFEF;
			}

			.primary {
				color: #1890FF;
				background: #E5F2FF;
			}
		}
	}
</style>
