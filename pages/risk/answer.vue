<template>
	<view class="answer">
		<u-navbar title="题目详情" />
		<block v-for="(item,index) in list" :key="index">
			<view class="box">
				<view class="title-box">
					<view class="title">{{index+1}}/{{list.length}}</view>
				</view>
				<view class="u-m-b-30"><text class="tag u-m-r-10">{{types[item.type]}}</text><text
						class="title-1 u-font-34 u-font-600">{{item.title}}</text>
				</view>
				<block v-for="(item1,index1) in item.options" :key="index1">
					<view class="item" :class="{active:item1.select==1}">{{item1.content}}
						<image v-if="item1.select==1" class="select-1" src="/static/images/select-1.svg" />
					</view>
				</block>
				<view v-if="item.hint" class="u-font-24 u-color-5" style="text-align: justify;">注释：{{item.hint}}</view>
			</view>
		</block>
		<view style="height: 40rpx;" />
	</view>
</template>

<script>
	import {
		viewQuestions
	} from "@/static/js/api"
	export default {
		data() {
			return {
				types: {
					0: "单选",
					1: "多选"
				},
				current: 0,
				list: []
			}
		},
		onLoad({
			id
		}) {
			this.getViewQuestions(id)
		},
		methods: {
			getViewQuestions(id) {
				viewQuestions({
					risk_record_id: id
				}).then(res => {
					this.list = res.data.question_snapshot
					console.log(this.list, "this.list")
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
		position: relative;
		margin: 80rpx 30rpx 30rpx 30rpx;
		padding: 105rpx 72rpx 52rpx 72rpx;
		background: #fff;
		border-radius: 50rpx;

		.item {
			position: relative;
			padding: 23rpx 46rpx;
			margin-bottom: 28rpx;
			border-radius: 45rpx;
			border: 1rpx solid #CBCCD1;

			.select-1 {
				position: absolute;
				top: 30rpx;
				right: 30rpx;
				width: 38rpx;
				height: 25rpx;
			}
		}

		.active {
			color: #4489F1;
			border: 1rpx solid #4489F1;
			background: rgba(244, 248, 251, 0.39);
		}

		.title-1 {
			line-height: 60rpx;
		}

		.title-box {
			position: absolute;
			top: -40rpx;
			left: 308rpx;
			width: 155rpx;
			height: 83rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			background: #fff;
			border-radius: 40rpx;
			border: 4rpx solid #FFFFFF;
			box-shadow: 0 3rpx 12rpx #DBE0FC;

			.title {
				width: 136rpx;
				height: 73rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				border-radius: 37rpx;
				border: 4rpx solid #1890FF;
			}
		}

		.tag {
			width: 92rpx;
			height: 44rpx;
			color: #1890FF;
			padding: 5rpx 22rpx;
			border-radius: 22rpx;
			background: rgba(229, 242, 255, 0.39);
		}
	}
</style>
