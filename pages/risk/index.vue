<template>
	<view class="risk">
		<u-navbar title="风险评估" />
		<block v-if="type=='info'">
			<view class="box">
				<!-- 	<view class="u-font-36 u-text-center u-font-600">信息收集</view> -->
				<block v-for="(item,index) in additional">
					<view class="u-m-b-30"><text class="tag u-m-r-10">{{types[item.type]}}</text><text
							class="title-1 u-font-34 u-font-600">{{item.title}}</text>
					</view>
					<block v-if="item.type==0||item.type==1">
						<block v-for="(item1,index1) in item.options">
							<view class="item" :class="{active:item1.select==1}"
								@click="select1(item,item1,index,index1)">
								<view class="u-flex-1" :class="{'u-p-r-40':item1.select==1}">{{item1.option}}</view>
								<image v-if="item1.select==1" class="select-1" src="/static/images/select-1.svg" />
							</view>
						</block>
					</block>
					<block v-if="item.type==2">
						<view class="item-1">
							<u-input v-model="item.value" clearable placeholder="请输入" />
						</view>
					</block>
					<block v-if="item.type==3">
						<view class="item-1">
							<u-input v-model="item.value" clearable placeholder="手机号" />
						</view>
						<view class="item-1 u-flex">
							<u-input class="u-flex-1" v-model="item.code" clearable placeholder="验证码" />
							<u-button size="mini" type="success" @click="getCode(item.value)">
								{{codeText}}
							</u-button>
						</view>
					</block>
				</block>
			</view>
			<u-button class="footer-btn u-m-t-40" type="primary" shape="circle" @click="next">下一步</u-button>
		</block>
		<u-verification-code ref="code" @change="codeChange"></u-verification-code>
		<block v-if="type=='questions'">
			<view class="bg" />
			<view class="box">
				<view class="title-box">
					<view class="title">{{index}}</view>
				</view>
				<view class="u-m-b-30">
					<text class="tag u-m-r-10">{{types[currentAnswer.type]}}</text>
					<text class="title-1 u-font-34 u-font-600">{{currentAnswer.title}}</text>
				</view>
				<block v-for="(item,index) in currentAnswer.options">
					<view class="item" :class="{active:item.select==1}" @click="select(index)">
						<view class="u-flex-1" :class="{'u-p-r-40':item.select==1}">{{item.content}}</view>
						<image v-if="item.select==1" class="select-1" src="/static/images/select-1.svg" />
					</view>
				</block>
				<view v-if="currentAnswer.hint" class="u-font-24 u-color-5" style="text-align: justify;">注释：{{currentAnswer.hint}}</view>
			</view>
			<view class="footer ">
				<view class="u-flex u-p-30">
					<view class="u-flex-1 ">
						<u-button type="primary" shape="circle" @click="submit">
							{{current+1==list.length?'提交':'下一题'}}
						</u-button>
					</view>
				</view>
			</view>
		</block>
	</view>
</template>

<script>
	import {
		sms,
		gathers,
		verification,
		addRiskRecord
	} from "@/static/js/api";
	export default {
		data() {
			return {
				codeText: '',
				types: {
					0: "单选",
					1: "多选",
					2: "填空",
					3: "填空"
				},
				index: 1,
				current: 0,
				list: [],
				additional: [],
				ended: 0,
				jump_id: null,
				currentAnswer: {},
				params: {
					list: []
				},
				type: "",
				method: ""
			}
		},
		onLoad({
			method
		}) {
			this.method = method
			this.getGathers()
		},
		methods: {
			select1(item, item1, index, index1) {
				if (item.type == 0) {
					this.additional[index].options.map(item => {
						item.select = 0
					})
					this.additional[index].options[index1].select = 1
				} else {
					if (item1.select == 0) {
						this.additional[index].options[index1].select = 1
					} else {
						this.additional[index].options[index1].select = 0
					}
				}
			},
			next() {
				let flag = false
				var data = []
				for (var i = 0; i < this.additional.length; i++) {
					var item = JSON.parse(JSON.stringify(this.additional[i]))
					//单选
					if (item.type == 0) {
						let isAnswer = item.options.some(item => item.select == 1)
						if (isAnswer) {
							data[i] = {
								id: item.id,
								type: item.type,
								title: item.title,
								options: item.options
							}
						} else {
							uni.showToast({
								title: `请选择${item.title}`,
								icon: "none"
							})
							return
						}
					}
					//多选
					if (item.type == 1) {
						var isAnswer = item.options.some(item => item.select == 1)
						if (isAnswer) {
							data[i] = {
								id: item.id,
								type: item.type,
								title: item.title,
								options: item.options
							}
						} else {
							uni.showToast({
								title: `请选择${item.title}`,
								icon: "none"
							})
							return
						}
					}
					//填空
					if (item.type == 2 || item.type == 3) {
						if (item.value) {
							if (item.type == 3) {
								if (!this.$u.test.mobile(item.value)) {
									uni.showToast({
										title: "手机号格式错误",
										icon: "none"
									})
									return
								}
								if (!item.code) {
									uni.showToast({
										title: "验证码不能为空",
										icon: "none"
									})
									return
								}
								this.params.code = item.code
								this.phone = item.value
								this.code = item.code
							}
							item.options = item.value
							// this.params.code = item.code
							// this.phone = item.value
							// this.code = item.code
							data[i] = {
								id: item.id,
								type: item.type,
								title: item.title,
								options: item.options
							}
						} else {
							uni.showToast({
								title: `请输入${item.title}`,
								icon: "none"
							})
							return
						}
					}
					flag = true
				}
				this.params.additional = data
				if (flag) {
					let isTel = this.additional.some(item => item.type == 3)
					if (isTel) {
						uni.showLoading({
							mask: true
						})
						verification({
							code: this.code,
							phone: this.phone
						}).then(res => {
							this.type = "questions"
							uni.hideLoading()
						}, err => {
							uni.hideLoading()
						})
					} else {
						this.type = "questions"
					}
				}
			},
			codeChange(text) {
				this.codeText = text
			},
			getCode(phone) {
				if (phone == "") {
					uni.showToast({
						title: "手机号不能为空",
						icon: "none"
					})
				} else if (!this.$u.test.mobile(phone)) {
					uni.showToast({
						title: "手机号格式错误",
						icon: "none"
					})
				} else {
					if (this.$refs.code.canGetCode) {
						uni.showLoading()
						sms({
							phone: phone
						}).then(res => {
							uni.hideLoading()
							this.$u.toast('短信已发送,请注意查收')
							this.$refs.code.start()
						}, err => {
							uni.hideLoading()
						})
					}
				}
			},
			getGathers() {
				gathers(1).then(res => {
					this.list = res.data.data
					this.currentAnswer = this.list[0]
					this.additional = res.data.meta.additional
					if (this.additional.length > 0) {
						this.type = "info"
					} else {
						this.type = "questions"
					}
					console.log(this.additional, "this.list")
				})
			},
			submit() {
				if (this.ended == 1) {
					this.params.list.push(this.list[this.current])
					this.params.additional = this.additional
					var data = {
						data: this.params
					}
					uni.showLoading({
						title: "提交中"
					})
					addRiskRecord(data).then(res => {
						uni.hideLoading()
						uni.redirectTo({
							url: `/pages/risk/result?id=${res.data.result_snapshot.risk_record_id}&method=${this.method}`
						})
					}, err => {
						uni.hideLoading()
					})
					return
				} else {
					// console.log(this.list[this.current], "上一题")
					this.params.list.push(this.list[this.current])
					console.log(this.params, "this.params")
					if (this.jump_id == null) {
						this.current++
						this.currentAnswer = this.list[this.current]
					} else {
						this.currentAnswer = this.list.find(item => item.id == this.jump_id)
						this.current = this.list.findIndex(item => item.id == this.jump_id)
					}
					this.index++
				}
			},
			select(index) {
				let {
					type,
					jump_id
				} = this.list[this.current]
				let {
					select,
					ended,
					jump_id: jump_id_1,
				} = this.list[this.current].options[index]
				this.ended = ended
				this.jump_id = jump_id_1 != null ? jump_id_1 : jump_id
				console.log(this.ended, "this.jump_id")
				if (type == 0) {
					this.list[this.current].options.map(item => {
						item.select = 0
					})
					this.list[this.current].options[index].select = 1
				} else {
					if (select) {
						this.list[this.current].options[index].select = 0
					} else {
						this.list[this.current].options[index].select = 1
					}
				}
			}
		}
	}
</script>


<style lang="scss" scoped>
	.risk {
		.footer-btn {
			position: fixed;
			bottom: 30rpx;
			left: 50rpx;
			width: calc(100% - 100rpx) !important;
		}

		/deep/ .u-field {
			padding: 10rpx 0;
		}

		.bg {
			width: 100%;
			height: 150rpx;
			background: #F4F7FA;
		}

		.box {
			position: relative;
			padding: 105rpx 72rpx;
			margin-top: -50rpx;
			background: #fff;
			border-radius: 50rpx 50rpx 0 0;

			.item-1 {
				padding: 6rpx 50rpx;
				margin-bottom: 28rpx;
				border-radius: 45rpx;
				border: 1rpx solid #CBCCD1;
			}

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

		.footer {
			position: absolute;
			bottom: 60rpx;
			width: 100%;

			.cut {
				width: 92rpx;
				height: 92rpx;
			}
		}
	}
</style>
