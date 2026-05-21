<template>
	<view class="red-packet">
		<u-navbar title="领取红包" />
		<image class="red-packet-bg" src="/static/images/bg.png" />
		<image class="red-packet-bg__title" src="/static/images/bg-title.png" @click="open" />
		<image class="red-packet-bg__center" src="/static/images/bg-center.png" />
		<image class="red-packet-bg__bottom" src="/static/images/bg-bottom.png" />
		<u-popup v-model="show" mode="center" :mask-close-able="false">
			<view class="wrap">
				<view class="amoun">￥{{ packet_amount }}</view>
				<image class="icon" src="/static/images/red.png" />
				<image class="btn" src="/static/images/btn.png" @click="back" />
			</view>
		</u-popup>
	</view>
</template>

<script>
import { receivePacke } from '@/static/js/api';
export default {
	data() {
		return {
			id: '',
			show: false,
			packet_amount: 0
		};
	},
	onLoad({ id }) {
		this.id = id;
	},
	methods: {
		async open() {
			let res = await receivePacke({
				result_record_id: this.id
			});
			this.packet_amount = res.data.packet_amount;
			this.show = true;
		},
		back() {
			uni.navigateBack({
				delta: 1
			});
		}
	}
};
</script>

<style lang="scss">
/deep/.u-mode-center-box {
	background-color: transparent !important;
}
.wrap {
	position: relative;
	.amoun {
		position: absolute;
		left: 40%;
		top: 28%;
		transform: translate(-50%, -50%);
		font-weight: bold;
		font-size: 36rpx;
		color: red;
		z-index: 22;
	}
	.icon {
		width: 600rpx;
		height: 600rpx;
	}
	.btn {
		position: absolute;
		left: 100rpx;
		bottom: 100rpx;
		width: 300rpx;
		height: 120rpx;
		animation: scaleDraw 5s ease-in-out infinite;
	}
}
@keyframes scaleDraw {
	/*定义关键帧、scaleDrew是需要绑定到选择器的关键帧名称*/
	0% {
		transform: scale(1); /*开始为原始大小*/
	}
	25% {
		transform: scale(1.1); /*放大1.1倍*/
	}
	50% {
		transform: scale(1);
	}
	75% {
		transform: scale(1.1);
	}
}
.red-packet {
	position: relative;
	width: 100%;
	height: 100vh;

	&-bg {
		position: absolute;
		width: 100%;
		height: calc(100vh - 44px);
		overflow: hidden;
	}
	&-bg__center {
		position: absolute;
		top: 200rpx;
		left: 0rpx;
		width: 740rpx;
		height: 1000rpx;
		z-index: 1;
	}
	&-bg__title {
		position: absolute;
		top: 858rpx;
		left: 314rpx;
		width: 150rpx;
		height: 150rpx;
		z-index: 3;
		animation: scaleDraw 5s ease-in-out infinite;
	}
	&-bg__bottom {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 700rpx;
		z-index: 2;
	}
}
</style>
