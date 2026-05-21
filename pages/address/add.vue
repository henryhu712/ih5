<template>
	<view class="add">
		<u-navbar title="添加地址" />
		<u-form class="form" :model="form" ref="uForm" :error-type="['toast']" label-width="200">
			<u-form-item label="联系人" prop="receipt_name">
				<u-input v-model="form.receipt_name" placeholder="请填写联系人姓名" />
			</u-form-item>
			<u-form-item label="手机号码" prop="receipt_phone">
				<u-input v-model="form.receipt_phone" placeholder="请填写联系人手机号码" />
			</u-form-item>
			<u-form-item label="所在城市" prop="province">
				<view @click="show=true">
					<u-input v-model="region" placeholder="请选择" :disabled="disabled" :style="disabled ? 'pointer-events:none' : ''" />
				</view>
			</u-form-item>
			<u-form-item label="具体地址" prop="full_address">
				<u-input v-model="form.full_address" type="textarea" placeholder="请填写具体地址" />
				<!-- 	<view style="width: 40rpx;text-align: right;">
					<u-icon name="/static/images/location-3.svg" width="28" height="28" />
				</view> -->
			</u-form-item>
			<u-form-item label="" label-width="0" :border-bottom="false">
				<view class="u-flex u-flex-1 u-row-between">
					<text>设置默认地址</text>
					<u-switch v-model="form.is_default" :active-value="1" :inactive-value="0" @change="change" />
				</view>
			</u-form-item>
		</u-form>
		<view class="u-m-t-80 u-p-30">
			<u-button shape="circle" type="primary" :loading="loading" throttle-time="0" @click="submit">确定</u-button>
			<u-button v-if="id" class="u-m-t-40" plain shape="circle" type="primary" throttle-time="0"
				@click="show1=true">
				删除
			</u-button>
		</view>
		<u-modal v-model="show1" :content="content" async-close show-cancel-button @confirm="remove" />
		<u-select v-model="show" :default-value="indexs" mode="mutil-column-auto" child-name="sub" label-name="name"
			value-name="code" :list="list" @confirm="confirm" />
	</view>
</template>

<script>
	import {
		regions,
		storeAddress,
		deleteAddress,
		addressDetails
	} from "@/static/js/api"
	import {
		getIndexbyCode
	} from "@/static/js/utils"
	export default {
		data() {
			return {
				disabled: true,
				content: "是否确定删除改地址信息？",
				indexs: [0, 0, 0],
				loading: false,
				region: "",
				form: {
					id: '',
					province: '',
					city: '',
					district: '',
					full_address: '',
					receipt_name: '',
					receipt_phone: '',
					is_default: 1
				},
				rules: {
					receipt_name: [{
						required: true,
						message: '请填写联系人姓名',
						trigger: ['change', 'blur'],
					}],
					receipt_phone: [{
						required: true,
						message: '请填写手机号',
						trigger: ['change', 'blur'],
					}, {
						validator: (rule, value, callback) => {
							return this.$u.test.mobile(value);
						},
						message: '手机号码不正确',
						trigger: ['change', 'blur'],
					}],
					province: [{
						required: true,
						message: '请选择所在城市',
						trigger: ['change', 'blur'],
					}],
					full_address: [{
						required: true,
						message: '请填写具体地址',
						trigger: ['change', 'blur'],
					}],

				},
				show: false,
				show1: false,
				list: [],
				type: "",
				id: ""
			};
		},
		onLoad({
			id,
			type
		}) {
			if (id) {
				this.type = type;
				this.id = id;
				this.getDetail();
			} else {
				this.getRegions();
			}
		},
		onReady() {
			this.$refs.uForm.setRules(this.rules);
		},
		methods: {
			remove() {
				deleteAddress({
					id: this.id
				}).then(res => {
					this.show1 = false;
					uni.navigateBack({
						delta: 1
					})
				}, err => {
					this.show1 = false;
				})
			},
			getDetail() {
				addressDetails({
					id: this.id
				}).then(res => {
					this.form.id = res.data.id;
					this.form.is_default = res.data.is_default;
					this.form.full_address = res.data.full_address;
					this.form.receipt_name = res.data.receipt_name;
					this.form.receipt_phone = res.data.receipt_phone;
					this.form.province = res.data.province.code;
					this.form.city = res.data.city.code;
					this.form.district = res.data.district.code;
					this.region = `${res.data.province.name},${res.data.city.name},${res.data.district.name}`;
					this.getRegions();
				})
			},
			change(e) {
				this.form.is_default = e;
			},
			getRegions() {
				regions().then(res => {
					this.list = res.data;
					if (this.id != "") {
						this.indexs[0] = getIndexbyCode(this.list, this.form.province);
						this.indexs[1] = getIndexbyCode(this.list, this.form.city);
						this.indexs[2] = getIndexbyCode(this.list, this.form.district);
					}
				})
			},
			confirm(e) {
				this.region = e.map(item => item.label).join(",");
				this.form.province = e[0].value;
				this.form.city = e[1].value;
				this.form.district = e[2].value;
				this.indexs[0] = getIndexbyCode(this.list, e[0].value);
				this.indexs[1] = getIndexbyCode(this.list, e[1].value);
				this.indexs[2] = getIndexbyCode(this.list, e[2].value);
			},
			submit() {
				this.$refs.uForm.validate(valid => {
					if (valid) {
						this.loading = true;
						storeAddress(this.form).then(res => {
							this.loading = false;
							uni.navigateBack({
								delta: 1
							})
						})
					}
				});
			}
		}
	};
</script>
<style>
	page {
		background: #F4F7FA;
	}
</style>
<style lang="scss" scoped>
	.add {
		.form {
			padding: 30rpx;
			background: #fff;
		}
	}
	.disabled {
		pointer-events: none;
	}
</style>