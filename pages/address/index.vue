<template>
	<view class="address">
		<u-navbar title="地址管理">
			<navigator slot="right" url="/pages/address/add">
				<u-icon class="u-m-r-30" name="plus-circle-fill" size="46" color="#4489F1" />
			</navigator>
		</u-navbar>
		<block v-if="list!=null">
			<block v-for="(item,index) in list" :key="index">
				<view class="item u-flex-1" @click="selectAddress(item)">
					<view class="u-flex u-row-between">
						<view class="u-flex u-flex-1">
							<u-tag class="u-m-r-16" v-if="item.is_default==1" text="默认" mode="dark" bg-color="#E8F0FF"
								color="#4489F1" type="primary" />
							<text>{{item.province.name}}{{item.city.name}}{{item.district.name}}</text>
						</view>
						<u-icon name="edit-pen" size="40" @click.native.stop="goAdd(item.id)" />
					</view>
					<view class="u-m-t-20 u-m-b-20">{{item.full_address}}</view>
					<view class="u-color-3">{{item.receipt_name}} <text class="u-m-l-30">{{item.receipt_phone}}</text>
					</view>
				</view>
			</block>
			<u-empty v-if="list.length==0" text=" " src="/static/images/none.svg" icon-size="160">
				<view slot="bottom" class="u-m-t-20 u-color-3">哎呀~服务地址为空，主人快去添加吧</view>
			</u-empty>
		</block>
	</view>
</template>

<script>
	import {
		addressList
	} from "@/static/js/api"
	export default {
		data() {
			return {
				list: null,
				method: ""
			}
		},
		onLoad({
			method
		}) {
			this.method = method
		},
		onShow() {
			this.getAddressList()
		},
		methods: {
			selectAddress(item) {
				if (this.method == 'order') {
					this.$pubSub.publish('changeAddress', item)
					uni.navigateBack({
						delta: 1
					})
				}
				return
			},
			goAdd(id) {
				uni.navigateTo({
					url: `/pages/address/add?id=${id}&type=editor`
				})
			},
			getAddressList() {
				addressList().then(res => {
					this.list = res.data.data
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
	.address {
		padding: 30rpx;

		.item {
			padding: 30rpx;
			margin-bottom: 20rpx;
			background: #fff;
			border-radius: 8rpx;
			box-shadow: 0 1rpx 3rpx rgba(0, 0, 0, 0.1);
		}
	}
</style>
