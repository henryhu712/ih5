<template>
	<view class="goods">
		<u-navbar title="商品列表" :is-fixed="false" />
		<view class="u-flex">
			<scroll-view class="left" scroll-y>
				<block v-for="(item,index) in classify" :key="index">
					<view class="left-item" :class="{active:index==current}" @click="selectClassify(index)">
						{{item}}
						<view v-if="index==current" class="active" />
					</view>
				</block>
			</scroll-view>
			<scroll-view class="right" scroll-y>
				<view style="height: 30rpx;" />
				<block v-for="(item,index) in goods" :key="index">
					<navigator :url="`/pages/goods/detail?id=${item.organ_good_id}`" class="right-item"
						hover-class="none">
						<u-image :src="item.cover" width="160" height="160" border-radius="20">
							<u-loading slot="loading" />
						</u-image>
						<view class="right u-flex-1 u-m-l-20">
							<view class="">{{item.name}}</view>
							<view class="u-flex">
								<text class="tag u-m-r-20" v-if="item.is_result==1">回传</text>
								<text class="tag" v-if="item.is_cash==1">返现</text>
							</view>
							<view class="u-flex u-row-between">
								<text>￥{{item.price}}</text>
								<!-- <u-number-box v-model="item.number" :min="0" input-width="50" bg-color="#fff"
									@change="valChange" /> -->
								<image class="cart" src="/static/images/cart-1.svg" @click.stop="selectGood(item)" />
							</view>
						</view>
					</navigator>
				</block>
			</scroll-view>
		</view>
		<!-- 		<view class="footer">
			<view class="u-flex u-p-l-30 u-p-t-20 u-p-b-20">
				<u-icon name="/static/images/cart.svg" size="62"></u-icon>
				<view class="u-p-l-20">
					<view class="u-font-600">￥{{total}}</view>
					<view class="u-font-26">共{{conut}}件</view>
				</view>
			</view>
			<navigator url="/pages/order/index" class="right-btn">
				去结算
			</navigator>
		</view> -->
	</view>
</template>

<script>
	let height = uni.getSystemInfoSync().windowHeight
	import {
		goodClass,
		organGoods
	} from "@/static/js/api"
	import {
		math
	} from '@/static/js/math'
	export default {
		data() {
			return {
				value: 1,
				current: "",
				classify: [],
				goods: [],
				conut: 0,
				total: "0.00"
			}
		},
		onLoad() {
			this.getGoodClass()
		},
		methods: {
			selectGood(item) {
				uni.setStorageSync("goodsInfo", JSON.stringify(item))
				uni.navigateTo({
					url: "/pages/order/index"
				})
			},
			getTotalPrice() {
				let array = this.goods.filter(item => item.number > 0)
				this.conut = array.length
				const sum = array.reduce((sum, item) => {
					return math.add(parseFloat(item.price) * item.number, sum)
				}, 0)
				this.total = sum.toFixed(2)
			},
			selectClassify(index) {
				this.current = index
				this.goods = []
				this.getOrganGoods()
			},
			getGoodClass() {
				goodClass().then(res => {
					this.classify = res.data
					this.current = Object.keys(this.classify)[0]
					this.selectClassify(this.current)
				})
			},
			getOrganGoods() {
				organGoods({
					class_id: this.current
				}).then(res => {
					this.goods = res.data.data
					// this.goods.map(item => {
					// 	item.number = 0
					// })
					console.log(this.goods, "商品列表")
				})
			},
			valChange(e) {
				this.getTotalPrice()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.goods {

		.left {
			width: 176rpx;
			height: calc(100vh - 44px);

			.left-item {
				position: relative;
				padding: 32rpx;

				& .active {
					position: absolute;
					left: 0;
					top: 34rpx;
					width: 6rpx;
					height: 34rpx;
					border-radius: 4rpx;
					background: #4489F1;
				}
			}

			.active {
				color: #4D94FF;
			}
		}

		.right {
			width: calc(100% - 176rpx);
			height: calc(100vh - 44px);

			.right-item {
				margin: 0 30rpx 30rpx 0;
				padding: 30rpx;
				display: flex;
				align-items: center;
				background: #F4F7FA;
				border-radius: 20rpx;

				.right {
					height: 160rpx;
					display: flex;
					flex-direction: column;
					justify-content: space-between;

					.tag {
						width: 100rpx;
						height: 40rpx;
						text-align: center;
						line-height: 40rpx;
						font-size: 20rpx;
						color: #EF6565;
						background: #FFE8E8;
						border-radius: 6rpx;
					}

					.cart {
						width: 45rpx;
						height: 45rpx;
					}

					/deep/ .u-numberbox {
						border-radius: 50rpx !important;
					}

					/deep/ .u-number-input {
						margin: 0;
					}

					/deep/ .u-icon-minus {
						border-radius: 50rpx 0 0 50rpx;
					}

					/deep/ .u-icon-disabled {
						background: #fff !important;
					}

					/deep/ .u-icon-plus {
						border-radius: 0 50rpx 50rpx 0;
					}
				}
			}
		}

		.footer {
			height: 60px;
			color: #ffffff;
			margin: 30rpx 30rpx 0 30rpx;
			background: #414141;
			border-radius: 60px;
			display: flex;
			align-items: center;
			justify-content: space-between;


			.right-btn {
				width: 223rpx;
				height: 60px;
				font-size: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				background: #4489F1;
				border-radius: 0px 60px 60px 0px;
			}
		}
	}
</style>
