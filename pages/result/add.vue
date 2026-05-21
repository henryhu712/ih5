<template>
	<view class="add">
		<u-navbar title="信息回传"></u-navbar>
		<view class="box">
			<u-form :model="form" ref="form" :error-type="['toast']">
				<u-form-item v-if="isShowName" label-width="0" prop="name">
					<u-field
						v-model="form.name"
						:disabled="disabled"
						label-width="0"
						:border-bottom="false"
						placeholder="请输入姓名"
					>
						<u-icon slot="icon" name="/static/images/user.svg" size="40" />
					</u-field>
				</u-form-item>
				<u-form-item v-if="isShowPhone" label-width="0" prop="phone">
					<u-field
						v-model="form.phone"
						:disabled="disabled"
						label-width="0"
						:border-bottom="false"
						placeholder="请输入联系方式"
					>
						<u-icon slot="icon" name="/static/images/phone-1.svg" size="40" />
					</u-field>
				</u-form-item>
				<u-form-item v-if="isShowPhone" label-width="0" prop="code" :border-bottom="false">
					<u-field
						v-model="form.code"
						label-width="0"
						class="u-flex-1"
						:disabled="disabled"
						:border-bottom="false"
						placeholder="短信验证码"
					>
						<u-icon slot="icon" name="/static/images/code.svg" size="40" />
						<u-button
							size="mini"
							slot="right"
							type="primary"
							:disabled="disabled"
							throttle-time="0"
							@click="getCode"
						>
							{{ codeText }}
						</u-button>
					</u-field>
				</u-form-item>
			</u-form>
		</view>
		<u-verification-code ref="uCode" @change="codeChange"></u-verification-code>
		<view v-if="isShowImage" class="box u-p-30">
			<view class="u-flex u-row-between u-m-b-20">
				<text>结果图片上传</text>
				<!-- <text>{{form.images.length||0}}/9</text> -->
			</view>
			<u-upload
				:action="action"
				custom-btn
				:show-progress="false"
				:deletable="!disabled"
				:file-list="fileList"
				width="190"
				height="190"
				@on-success="onSuccess"
				@on-error="onError1"
				@on-remove="onRemove"
			>
				<view class="add-bg" v-if="!disabled" slot="addBtn">
					<u-icon name="/static/images/add.png" size="60" />
				</view>
			</u-upload>
		</view>
		<view v-if="!disabled" class="u-p-40">
			<u-button
				:disabled="disabled"
				type="primary"
				shape="circle"
				throttle-time="0"
				:loading="loading"
				@click="submit"
			>
				提交
			</u-button>
		</view>
	</view>
</template>

<script>
import { config } from '@/static/js/config';
import { sms, resultData, resultContent, resultDetails } from '@/static/js/api';
export default {
	data() {
		return {
			action: `${config.base_url}/api/images`,
			fileList: [],
			codeText: '获取验证码',
			form: {},
			rules: {
				images: [
					{
						required: true,
						min: 1,
						message: '请上传结果图片',
						// 可以单个或者同时写两个触发验证方式
						trigger: ['change']
					}
				],
				sex: [
					{
						required: true,
						message: '请选择性别',
						trigger: 'blur'
					}
				],
				age: [
					{
						required: true,
						message: '年龄不能为空',
						trigger: 'blur'
					}
				],
				name: [
					{
						required: true,
						message: '姓名不能为空',
						trigger: 'blur'
					}
				],
				number: [
					{
						required: true,
						message: '唯一编码不能为空',
						trigger: 'blur'
					}
				],
				order_sn: [
					{
						required: true,
						message: '订单号不能为空',
						trigger: 'blur'
					}
				],
				address: [
					{
						required: true,
						message: '收货地址不能为空',
						trigger: 'blur'
					}
				],
				phone: [
					{
						required: true,
						message: '手机号不能为空',
						trigger: 'blur'
					},
					{
						validator: (rule, value, callback) => {
							return this.$u.test.mobile(value);
						},
						message: '手机号格式错误',
						trigger: ['blur']
					}
				],
				code: [
					{
						required: true,
						message: '验证码不能为空',
						trigger: 'blur'
					}
				]
			},
			content: [],
			rid: '',
			status: '',
			loading: false
		};
	},
	computed: {
		disabled() {
			return this.status === 1 || this.status === 0;
		},
		isShowImage() {
			return this.content.some((item) => item == 'images');
		},
		isShowName() {
			return this.content.some((item) => item == 'name');
		},
		isShowSex() {
			return this.content.some((item) => item == 'sex');
		},
		isShowAge() {
			return this.content.some((item) => item == 'age');
		},
		isShowNumber() {
			return this.content.some((item) => item == 'number');
		},
		isShowOrder() {
			return this.content.some((item) => item == 'order_sn');
		},
		isShowAddress() {
			return this.content.some((item) => item == 'address');
		},
		isShowPhone() {
			return this.content.some((item) => item == 'phone');
		},
		isShowRisk() {
			return this.content.some((item) => item == 'is_high_risk');
		}
	},
	onLoad({ id, rid, status }) {
		this.form.order_id = id;
		this.rid = rid;
		if (status) this.status = Number(status);
		this.getResultContent();
	},
	onReady() {
		this.$refs.form.setRules(this.rules);
	},
	methods: {
		async getResultContent() {
			let res = await resultContent({
				order_id: this.form.order_id
			});
			this.content = res.data;
			this.content.map((item) => {
				if (item == 'images') {
					this.form[item] = [];
				} else {
					this.form[item] = '';
				}
			});
			this.form.code = '';
			if (this.status !== '') {
				let res1 = await resultDetails({
					result_record_id: this.rid
				});
				for (var key in this.form) {
					this.$set(this.form, key, res1.data[key]);
				}
				this.fileList = res1.data.images_prim.map((item) => {
					return {
						url: item
					};
				});
				this.$forceUpdate();
			}
		},
		onRemove(e) {
			this.form.images.splice(e, 1);
		},
		onError1() {
			uni.showToast({
				title: '上传失败',
				icon: 'none'
			});
		},
		onSuccess(e) {
			this.form.images.push(e.url);
			uni.showToast({
				title: '上传成功',
				icon: 'none'
			});
		},
		codeChange(text) {
			this.codeText = text;
		},
		getCode() {
			if (this.form.phone == '') {
				uni.showToast({
					title: '手机号不能为空',
					icon: 'none'
				});
			} else if (!this.$u.test.mobile(this.form.phone)) {
				uni.showToast({
					title: '手机号格式错误',
					icon: 'none'
				});
			} else {
				if (this.$refs.uCode.canGetCode) {
					uni.showLoading();
					sms({
						phone: this.form.phone
					}).then(
						(res) => {
							uni.hideLoading();
							this.$u.toast('短信已发送,请注意查收');
							this.$refs.uCode.start();
						},
						(err) => {
							uni.hideLoading();
						}
					);
				}
			}
		},
		submit() {
			this.$refs.form.validate((valid) => {
				if (valid) {
					this.loading = true;
					this.form.id = this.rid;
					resultData(this.form).then(
						(res) => {
							this.$pubSub.publish('initList');
							this.loading = false;
							let { is_cash, result_record_id } = res.data;
							if (is_cash == 1) {
								uni.redirectTo({
									url: `/pages/result/red-packet?id=${result_record_id}`
								});
							} else {
								uni.showModal({
									title: '提示',
									showCancel: false,
									content: '提交成功',
									success: (res) => {
										if (res.confirm) {
											uni.navigateBack({
												delta: 1
											});
										}
									}
								});
							}
						},
						(err) => {
							this.loading = false;
						}
					);
				}
			});
		}
	}
};
</script>
<style>
page {
	background: #f4f7fa;
}
</style>
<style lang="scss" scoped>
.add {
	.box {
		margin: 30rpx;
		padding: 0 30rpx;
		border-radius: 30rpx;
		background: #fff;

		/deep/ .u-field {
			padding: 20rpx 0 !important;
		}
	}

	.add-bg {
		width: 190rpx;
		height: 190rpx;
		margin: 10rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 10rpx;
		background: #e5e5e5;
	}
}
</style>
