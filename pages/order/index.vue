<template>
	<view class="order">
		<u-navbar title="订单" title-color="#fff" back-icon-color="#fff" is-fixed :border-bottom="false"
			:background="{}" />
		<view class="box u-m-t-55">
			<view class="tab">
				<block v-for="(item,index) in tabs" :key="index">
					<view class="tab-item" :class="{active:form.type==index}" @click="selectTabs(index)">
						<text class="tab-text">{{item}}</text>
						<image v-if="form.type==0&&index==1" class="tab-right" src="/static/images/tab-right.png" />
						<image v-if="form.type==1&&index==0" class="tab-left" src="/static/images/tab-left.png" />
					</view>
				</block>
			</view>
			<view class="u-p-30">
				<block v-if="form.type==0">
					<view class="u-flex u-row-between" style="height: 60rpx;" @click="show1=true">
						<text class="u-color-1">区域选择</text>
						<view class="">
							<text>{{region||"请选择"}}</text>
							<u-icon name="arrow-right"></u-icon>
						</view>
					</view>
					<u-divider v-if="devices!=null&&devices.length==0" margin-top="20" margin-bottom="20">
						该地区暂无设备
					</u-divider>
					<block v-for="(item,index) in devices" :key="index">
						<view class="u-m-t-34">
							<u-checkbox v-model="item.checked" shape="circle" size="46"
								@change="(res)=>{onChange(res,index)}">
								<view class="item">
									<u-icon name="/static/images/location.svg" size="90" />
									<view class="u-m-l-20 u-flex-1">
										<view class="title u-m-b-20 u-font-32 u-font-bold">
											{{item.device.detail_address}}
										</view>
										<view class="item-1">
											<view class="u-font-28 u-line-1" style="width: 440rpx;">{{item.good.name}}
											</view>
											<view class="u-font-26">
												<text class="u-color-3">剩余库存：</text>
												<text class="u-color-5">{{item.inventory}}</text>
											</view>
										</view>
									</view>
								</view>
							</u-checkbox>
						</view>
					</block>
				</block>
				<block v-if="form.type==1">
					<text class="u-color-1">地址信息</text>
					<view class="u-flex u-row-between u-m-t-35" @click="goAddress">
						<view v-if="address!=null" class="u-flex">
							<u-icon name="/static/images/map.svg" size="80" />
							<view class="u-m-l-20">
								<view class="u-font-600 u-font-32">
									{{address.province.name}}{{address.city.name}}{{address.district.ename}}{{address.full_address}}
								</view>
								<view class="u-m-t-10 u-color-1 u-font-28">
									<text
										class="u-m-r-20">{{address.receipt_name}}</text><text>{{address.receipt_phone}}</text>
								</view>
							</view>
						</view>
						<view v-else>
							暂无地址信息，快去添加吧~
						</view>
						<u-icon name="arrow-right" color="#999" />
					</view>
				</block>
			</view>
		</view>
		<view class="box u-p-30">
			<view class="u-font-34 u-font-600">商品信息</view>
			<block v-for="(item,index) in goods" :key="index">
				<view class="u-flex good-item">
					<u-image :src="item.cover" width="160" height="160" border-radius="20">
						<u-loading slot="loading" />
					</u-image>
					<view class="right">
						<view class="">{{item.name}}</view>
						<view class="u-flex u-row-between">
							<text class="u-color-4">￥{{item.price}}</text><text>x1</text>
						</view>
					</view>
				</view>
				<view v-if="item.is_cash==1" class="u-color-3 u-m-t-25">
					<u-icon name="info-circle" />
					<text>检测结果回传至平台可获取返现</text>
				</view>
			</block>
			<u-line color="#E5E5E5" margin="25rpx 0" />
			<view class="u-text-right u-color-4 u-font-34">小计：￥{{goods[0].price}}</view>
		</view>
		<view v-if="form.type==1" class="box u-p-30 u-flex u-row-between">
			<text class="u-font-34">运费</text>
			<text>￥{{goods[0].freight_amount}}</text>
		</view>
		<view v-if="form.type==1" class="box u-p-30  u-row-between">
			<view class="u-font-34">备注</view>
			<textarea class="textarea" v-model="form.remark" placeholder="请输入您的备注信息"
				placeholder-style="color:#999999" />
		</view>
		<view style="height: 160rpx;" />
		<view class="footer">
			<view class="u-flex-1 u-flex u-row-between">
				<view class="u-flex u-p-l-30 u-p-t-20 u-p-b-20">
					<u-icon name="/static/images/cart.svg" size="62"></u-icon>
					<view class="u-p-l-20">
						<view class="u-font-600">￥{{price}}</view>
						<!-- <view class="u-font-26">共3件</view> -->
					</view>
				</view>
				<view class="right-btn" throttle-time="0" @click="submit">
					去结算
				</view>
			</view>
		</view>
		<u-select v-model="show1" :default-value="indexs" mode="mutil-column-auto" child-name="sub" label-name="name"
			value-name="code" :list="list" @confirm="confirm" />
		<u-popup v-model="show" mode="center" width="690" border-radius="30" closeable close-icon="close-circle-fill"
			close-icon-color="#D3D3D3" close-icon-size="50">
			<view class="u-text-center u-m-t-30 u-font-34">用户知情同意书</view>
			<view class=" u-p-l-60 u-p-r-60">
				<view class="u-color-3 u-p-t-74 u-p-b-74">
					<!-- 针对人类免疫缺陷病毒I型尿液抗体检测试剂,每位用户每月可通过回传检测结果可免费享受一次全额返现。 -->
					1、正确回传结果后将在7个工作日内审核并退还押金，请耐心等待。遇法定节假日，审核时间顺延。<br/>
					2、请在领取试剂后三个月内回传结果，如选择不回传结果，押金将不再退还。<br/>
					3、此试剂为自检试剂，不能作为艾滋病诊断依据，若检测结果为阳性，请到当地疾控或正规医院进行进一步检测。
				</view>
				<view class="u-p-b-62">
					<u-button type="primary" style="height: 90rpx;" shape="circle" throttle-time="0" @click="goPay">
						阅读，并同意</u-button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		regions,
		addressList,
		orderInformation
	} from "@/static/js/api"
	import {
		getIndexbyCode
	} from "@/static/js/utils"
	import {
		math
	} from '@/static/js/math'
	import {
		request
	} from "@/static/js/http"

	export default {
		data() {
			return {
				region: "",
				indexs: [0, 0, 0],
				form: {
					type: 0,
					num: 1,
					organ_good_id: "",
					organ_good_bind_id: "",
					address_id: "",
					remark: "",
					district_code: "500101"
				},
				show: false,
				show1: false,
				checked: false,
				goods: [],
				devices: null,
				list: [],
				tabs: {
					0: "机器自取",
					1: "快递邮寄"
				},
				price: 0,
				address: null,
				is_risk: null
			}
		},
		onLoad({
			goodsInfo
		}) {
			let info = JSON.parse(uni.getStorageSync("goodsInfo"))
			this.goods = [info]
			console.log(this.goods, "this.goods")
			this.price = info.price
			this.form.organ_good_id = info.organ_good_id
			this.getRegions()
			this.$pubSub.subscribe('changeAddress', (msg, data) => {
				this.address = data
				this.form.address_id = data.id
				this.getOrderInformation()
			})
		},
		methods: {
			selectTabs(index) {
				this.form.type = index
				if (index == 1) {
					this.getAddress()
				} else {
					this.price = this.goods[0].price
				}
			},
			onChange(e, index) {
				this.devices.map(item => {
					item.checked = false
				})
				this.devices[index].checked = e.value
				let data = this.devices.find(item => item.checked == true)
				if (data) {
					this.form.organ_good_bind_id = data.organ_good_bind_id
				} else {
					this.form.organ_good_bind_id = ""
				}
			},
			goAddress() {
				uni.navigateTo({
					url: "/pages/address/index?method=order"
				})
			},
			getAddress() {
				addressList().then(res => {
					if (res.data.data.length > 0) {
						this.address = res.data.data.find(item => item.is_default == 1)
						this.form.address_id = this.address.id
						this.getOrderInformation()
					} else {
						this.address = null;
					}
				})
			},
			submit() {
				if (this.form.type == 0) {
					if (this.region == "") {
						uni.showToast({
							title: "请选择区域",
							icon: "none"
						})
					} else if (!this.form.organ_good_bind_id) {
						uni.showToast({
							title: "请选择设备",
							icon: "none"
						})
					} else {
						this.show = true;
						let order = {
							price: this.price,
							num: this.form.num,
							type: this.form.type,
							organ_good_id: this.form.organ_good_id,
							organ_good_bind_id: this.form.organ_good_bind_id
						}
						uni.setStorageSync('order', order)
					}
				} else {
					if (!this.address) {
						uni.showToast({
							title: "请添加地址信息",
							icon: "none"
						})
					} else {
						this.show = true;
						let order = {
							price: this.price,
							num: this.form.num,
							type: this.form.type,
							remark: this.form.remark,
							address_id: this.form.address_id,
							organ_good_id: this.form.organ_good_id
						}
						uni.setStorageSync('order', order)
					}
				}
			},
			getOrderInformation() {
				uni.showLoading({
					mask: true
				})
				orderInformation(this.form).then(res => {
					console.log(res, "订单信息")
					let {
						good,
						devices,
						is_risk
					} = res.data.data
					devices.map(item => {
						item.checked = false
					})
					this.devices = devices
					this.is_risk = is_risk
					this.price = good.order_money
					uni.hideLoading()
				}, err => {
					uni.hideLoading()
				})
			},
			confirm(e) {
				this.form.district_code = e[2].value
				this.region = e.map(item => item.label).join(",")
				this.indexs[0] = getIndexbyCode(this.list, e[0].value)
				this.indexs[1] = getIndexbyCode(this.list, e[1].value)
				this.indexs[2] = getIndexbyCode(this.list, e[2].value)
				this.getOrderInformation()
			},
			getRegions() {
				regions().then(res => {
					this.list = res.data
					this.selectDistrictByOrganId(sessionStorage.getItem("organId"))
				})
			},
			goPay() {
				this.show = false
				if (this.is_risk === 1) {
					uni.redirectTo({
						url: "/pages/risk/index?method=order"
					})
				} else {
					uni.redirectTo({
						url: "/pages/order/pay"
					})
				}
			},
			selectDistrictByOrganId(organ_id) {
				request({
					"url": "/api/getOrganDistrict",
					"method": "GET",
				}).then(res => {
					console.log(res, '当前机构所在区域')
					if (Object.keys(res.data.data).length !== 0) {
						this.indexs[0] = getIndexbyCode(this.list, res.data.data.province)
						this.indexs[1] = getIndexbyCode(this.list, res.data.data.city)
						this.indexs[2] = getIndexbyCode(this.list, res.data.data.district)
						this.form.district_code = res.data.data.district
						this.region = res.data.data.label
						this.getOrderInformation()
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
	.order {
		width: 100%;
		height: 379rpx;
		background-size: 100% 100%;
		background-image: url(../../static/images/order-bg.svg);

		.box {
			margin: 30rpx;
			border-radius: 30rpx;
			background: #ffffff;
			box-shadow: 0 3rpx 12rpx rgba(22, 119, 185, 0.1);

			.tab {
				height: 88rpx;
				font-size: 36rpx;
				color: #ffffff;
				display: flex;
				align-items: center;

				.tab-item {
					position: relative;
					flex: 1;
					height: 100%;
					display: flex;
					align-items: center;
					justify-content: center;

					.tab-text {
						position: absolute;
						z-index: 2;
						left: 50%;
						top: 50%;
						transform: translate(-50%, -50%);
					}

					.tab-left {
						position: absolute;
						z-index: 1;
						top: 0;
						left: 0;
						width: 100%;
						height: 113rpx;
					}

					.tab-right {
						position: absolute;
						z-index: 1;
						top: 0;
						right: 0;
						width: 100%;
						height: 113rpx;
					}
				}

				.active {
					color: #4489F1;
					font-weight: bold;
				}
			}

			/deep/ .u-checkbox {
				display: flex;
				align-items: flex-start !important;

				.u-checkbox__label {
					flex: 1;
					margin-left: 20rpx;
					margin-right: 0;
				}

				.u-checkbox__icon-wrap--circle {
					margin-top: 30rpx;
				}

				.title {
					line-height: 30rpx;
				}

				.item {

					display: flex;
					align-items: flex-start;

					.item-1 {
						flex: 1;
						padding: 20rpx;
						margin-bottom: 20rpx;
						border-radius: 20rpx;
						background: #F4F7FA;
					}

					.item-1:nth-last-child(1) {
						margin-bottom: 0;
					}
				}
			}

			.good-item {
				margin-top: 30rpx;

				.right {
					flex: 1;
					margin-left: 20rpx;
					height: 160rpx;
					display: flex;
					flex-direction: column;
					justify-content: space-between;
				}
			}

			.textarea {
				width: 100%;
				padding: 20rpx;
				margin-top: 20rpx;
				box-sizing: border-box;
				border-radius: 30rpx;
				border: 1rpx solid #E5E5E5;
			}
		}

		.footer {
			position: fixed;
			bottom: 30rpx;
			width: 90%;
			left: 5%;
			color: #ffffff;
			background: #414141;
			border-radius: 120rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;


			.right-btn {
				width: 223rpx;
				height: 120rpx;
				font-size: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				background: #4489F1;
				border-radius: 0 120rpx 120rpx 0;
			}
		}
	}
</style>
