<template>
	<view class="result">
		<u-navbar title="结果回传">
			<navigator url="/pages/result/add" slot="right" hover-class="none" />
			<!-- <u-icon class="u-m-r-30" name="plus-circle-fill" size="45" color="#4489F1" />
			</navigator> -->
		</u-navbar>
		<view class="info u-color-5 u-font-26">
			<u-icon class="u-m-r-10" name="/static/images/info.svg" size="32" />检测结果回传至平台，审核通过后可获得平台返现。
		</view>
		<view style="height: 80rpx;" />
		<block v-for="(item,index) in list" :key="index">
			<view class="item" @click="goAdd(item.id,item.result_record_id,item.result_status)">
				<u-icon class="icon" :name="item.result_status|filterStatus" size="124" />
				<view class="u-m-b-20">订单号：{{item.out_trade_no}}</view>
				<view class="u-m-b-20 u-color-1">订单金额：<text class="u-color-4">{{item.order_amount}}</text></view>
				<view class="u-m-b-20 u-color-1">回传可返押金：{{item.cash_amount}}</view>
				<view class="u-m-b-20 u-color-3">
					<u-icon name="calendar" size="34" /><text class="u-m-l-14">{{item.created_at}}</text>
				</view>
				<view class="u-color-1">反馈：{{item.reason}}</view>
			</view>
		</block>
		<u-empty v-if="list.length==0&&status=='nomore'" text=" " src="/static/images/none.svg" icon-size="160"
			margin-top="100">
			<view slot="bottom" class="u-m-t-20 u-color-3">暂无相关订单信息</view>
		</u-empty>
		<u-loadmore v-else :status="status" :icon-type="iconType" :load-text="loadText" />
		<view style="height: 40rpx;" />
	</view>
</template>

<script>
	import {
		resultList
	} from "@/static/js/api"
	export default {
		data() {
			return {
				status: 'loadmore',
				iconType: 'flower',
				loadText: {
					loadmore: '上拉加载数据',
					loading: '努力加载中',
					nomore: '没有更多数据了'
				},
				page: 1,
				list: []
			}
		},
		filters: {
			filterStatus(status) {
				if (status === "") {
					return "/static/images/audit-1.svg"
				}
				if (status === 0) {
					return "/static/images/audit-2.svg"
				}
				if (status === 1) {
					return "/static/images/audit-3.svg"
				}
				if (status === 2) {
					return "/static/images/audit-4.svg"
				}
			}
		},
		onLoad() {
			this.getResultList()
			this.$pubSub.subscribe('initList', (msg, data) => {
				this.list = []
				this.page = 1
				this.getResultList()
			})
		},
		onReachBottom() {
			this.getResultList()
		},
		methods: {
			goAdd(id, rid, status) {
				uni.navigateTo({
					url: `/pages/result/add?id=${id}&rid=${rid}&status=${status}`
				})
			},
			getResultList() {
				resultList({
					page: this.page
				}).then(res => {
					let {
						data,
						meta
					} = res.data
					this.list = [...this.list, ...data]
					let {
						current_page,
						total_pages
					} = meta.pagination
					if (current_page == total_pages) {
						this.status = "nomore"
					} else {
						this.page++
						this.status = "loadmore"
					}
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
	.result {
		.info {
			position: fixed;
			width: 100%;
			padding-left: 33rpx;
			height: 80rpx;
			display: flex;
			align-items: center;
			background: #DBE9FF;
			z-index: 99999;
		}

		.item {
			position: relative;
			padding: 30rpx;
			margin: 30rpx;
			border-radius: 30rpx;
			background: #fff;

			.icon {
				position: absolute;
				right: 30rpx;
				top: 30rpx;
			}
		}
	}
</style>
