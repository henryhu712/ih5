<template>
	<view class="order">
		<u-navbar title="我的订单" :border-bottom="false" />
		<view class="tabs">
			<block v-for="(item,index) in tabs" :key="index">
				<view class="tab-item" :class="{active:current==index}" @click="tabChange(index)">
					{{item.title}}
				</view>
			</block>
		</view>
		<view style="height: 100rpx;" />
		<block v-for="(item,index) in list" :key="item.id">
			<navigator :url="`/pages/order/detail?id=${item.id}`" class="list-item" hover-class="none">
				<view class="status success">{{statusText[item.status]}}</view>
				<view class="u-font-600 u-font-32 u-m-b-26">{{item.location}}</view>
				<view class="u-flex u-m-b-36">
					<u-image :src="item.good.cover" width="160" height="160" border-radius="30">
						<u-loading slot="loading" />
					</u-image>
					<view class="right u-flex-1 u-m-l-14">
						<view class="u-font-bold u-line-2">{{item.good.name}}</view>
						<view class="u-flex u-row-between">
							<text class="u-color-4 u-font-36 u-font-bold">￥{{item.good.price}}</text>
							<text class="u-color-1 u-font-36">x1</text>
						</view>
					</view>
				</view>
				<view class="u-flex u-row-between">
					<text class="u-color-3">{{item.created_at}}</text>
					<text>实付款：<text class="u-color-4">￥{{item.order_amount}}</text></text>
				</view>
				<view class="u-text-right ">
					<u-button class="u-m-t-30 u-m-l-30" v-if="item.status==6" size="medium" shape="circle"
						throttle-time="0" @click="onDeleteOrder(item.id,index)">
						删除订单
					</u-button>
					<u-button class="u-m-t-30 u-m-l-30" v-if="item.status==0" size="medium" shape="circle"
						throttle-time="0" @click="onCancelOrder(item.id,index)">
						取消订单
					</u-button>
					<u-button class="u-m-t-30 u-m-l-30" v-if="item.status==0" size="medium" type="primary" plain
						shape="circle" throttle-time="0" @click="onPay(item)">支付
					</u-button>
					<u-button class="u-m-t-30 u-m-l-30" v-if="item.status==1" size="medium" type="primary" plain
						shape="circle" throttle-time="0" @click="onShipment(item.out_trade_no)">立即取货</u-button>
				</view>
			</navigator>
		</block>
		<u-empty v-if="list.length==0&&status=='nomore'" text=" " src="/static/images/none.svg" icon-size="160"
			margin-top="100">
			<view slot="bottom" class="u-m-t-20 u-color-3">暂无相关订单信息</view>
		</u-empty>
		<u-loadmore v-else :status="status" :icon-type="iconType" :load-text="loadText" />
		<u-modal v-model="show" show-cancel-button async-close content="是否确定删除此订单?" @confirm="onConfirm" />
		<u-modal v-model="show1" show-cancel-button async-close content="是否确定取消此订单?" @confirm="onConfirm1" />
	</view>
</template>

<script>
	import {
		orderList,
		cancelOrder,
		deleteOrder,
		goodShipment
	} from "@/static/js/api"
	export default {
		data() {
			return {
				statusText: {
					0: "待支付",
					1: "待机器提货",
					2: "待发货",
					3: "待结果回传",
					4: "待审核",
					5: "已完成",
					6: "已取消"
				},
				show: false,
				show1: false,
				status: 'loadmore',
				iconType: 'flower',
				loadText: {
					loadmore: '上拉加载数据',
					loading: '努力加载中',
					nomore: '没有更多数据了'
				},
				current: 0,
				tabs: [{
					title: "全部",
					value: ""
				}, {
					title: "待支付",
					value: 0
				}, {
					title: "待处理",
					value: 1
				}, {
					title: "已完成",
					value: 5
				}],
				list: [],
				id: "",
				index: 0,
				page: 1
			}
		},
		onLoad() {
			this.getOrderList()
		},
		onReachBottom() {
			this.getOrderList()
		},
		methods: {
			onPay(e) {
				uni.setStorageSync('order', {
					type: e.type,
					price: e.order_amount
				})
				uni.redirectTo({
					url: "/pages/order/pay?out_trade_no=" + e.out_trade_no
				})
			},
			onShipment(e) {
				uni.redirectTo({
					url: "/pages/order/pick?out_trade_no=" + e
				})
			},
			onConfirm1() {
				cancelOrder({
					order_id: this.id
				}).then(res => {
					this.list[this.index].status = 6;
					this.show1 = false
					uni.showToast({
						title: "取消成功",
						icon: "none"
					})
				})
			},
			onConfirm() {
				deleteOrder({
					order_id: this.id
				}).then(res => {
					this.list.splice(this.index, 1)
					this.show = false
					uni.showToast({
						title: "删除成功",
						icon: "none"
					})
				})
			},
			onCancelOrder(id, index) {
				this.id = id
				this.index = index
				this.show1 = true
			},
			onDeleteOrder(id, index) {
				this.id = id
				this.index = index
				this.show = true
			},
			tabChange(e) {
				if (this.current === e) return
				this.current = e
				this.list = []
				this.page = 1
				this.status = "loading"
				this.getOrderList()
			},
			getOrderList() {
				if (this.status == "nomore") return
				this.status = "loading"
				orderList({
					page: this.page,
					status_type: this.tabs[this.current].value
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
					console.log(data, "订单列表")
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
	.order {
		padding: 0 30rpx 30rpx 30rpx;

		.tabs {
			position: fixed;
			top: 44px;
			width: 93%;
			z-index: 999;
			height: 100rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			box-sizing: border-box;
			background-color: #F4F7FA;

			.tab-item {
				width: 144rpx;
				height: 60rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				border-radius: 30rpx;
				background-color: #fff;
			}

			.active {
				color: #fff;
				background: #4489F1;
			}
		}

		.list-item {
			position: relative;
			padding: 30rpx;
			margin-bottom: 20rpx;
			border-radius: 30rpx;
			background: #fff;

			.right {
				height: 160rpx;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
			}

			.status {
				position: absolute;
				top: 0;
				right: 0;
				padding: 0 20rpx;
				min-width: 130rpx;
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
