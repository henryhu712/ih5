<template>
	<view class="order-info">
		<u-navbar title="订单详情" />
		<block v-if="info!=null">
			<view class="box">
				<view class="u-font-34 u-font-600 u-m-b-30">商品信息</view>

				<view class="u-flex u-m-b-36">
					<u-image :src="info.good.cover" width="160" height="160" border-radius="30">
						<u-loading slot="loading" />
					</u-image>
					<view class="right u-flex-1 u-m-l-14">
						<view class="u-font-bold u-line-2">{{info.good.name}}</view>
						<view class="u-flex u-row-between">
							<text class="u-color-4 u-font-36 u-font-bold">￥{{info.good.price}}</text>
							<text class="u-color-1 u-font-36">x1</text>
						</view>
					</view>
				</view>
				<view class="u-flex u-row-between">
					<text class="u-color-3">{{info.created_at}}</text>
					<text>实付款：<text class="u-color-4">￥{{info.order_amount}}</text></text>
				</view>
			</view>
			<view class="box">
				<view class="u-flex u-row-between u-m-b-30">
					<view>收货方式</view>
					<view>{{info.type==0?"机器自取":"快递邮寄"}}</view>
				</view>
				<view class="u-flex u-col-top u-row-between u-m-b-30">
					<view class="w200">收货信息</view>
					<view class="u-color-3 u-flex-1 u-text-right">
						<view v-if="info.type==1" class="u-m-b-20">{{info.location.receipt_name}}
							<text class="u-m-l-20">{{info.location.receipt_phone}}</text>
						</view>
						<view class="">{{info.type==0?info.location:info.location.address}}</view>
					</view>
				</view>
				<view class="u-flex u-row-between u-m-b-30">
					<view class="w200">订单编号</view>
					<view class="u-flex-1 u-text-right">{{info.out_trade_no}}</view>
				</view>
				<view v-if="info.type==1" class="u-flex u-row-between u-m-b-30">
					<view class="w200">合作物流</view>
					<view class="u-flex-1 u-text-right">{{info.logistics || "-"}}</view>
				</view>
				<view v-if="info.type==1" class="u-flex u-row-between u-m-b-30">
					<view class="w200">快递编号</view>
					<view class="u-flex-1 u-text-right">{{info.logistic_number || "-"}}</view>
				</view>
				<view class="u-flex u-row-between u-m-b-30">
					<view class="w200">下单时间</view>
					<view class="u-flex-1 u-text-right">{{info.created_at}}</view>
				</view>
				<view v-if="info.type==0" class="u-flex u-row-between">
					<view class="w200">取货时间</view>
					<view class="u-flex-1 u-text-right">{{info.pick_time || "-"}}</view>
				</view>
				<view v-if="info.type==1" class="u-flex u-col-top u-row-between u-m-t-30">
					<view class="w200">备注</view>
					<view class="u-flex-1 u-text-right">{{info.remark}}</view>
				</view>
			</view>
		</block>
	</view>
</template>

<script>
	import {
		orderDetails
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
			this.getDetail(id);
		},
		methods: {
			getDetail(id) {
				orderDetails({
					order_id: id
				}).then(res => {
					this.info = res.data;
					console.log(this.info, "详情")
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
		margin: 30rpx;
		padding: 30rpx;
		background: #fff;
		border-radius: 30rpx;

		.w200 {
			width: 200rpx;
		}

		.right {
			height: 160rpx;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
		}
	}
</style>
