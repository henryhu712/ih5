import {
	request
} from "./http"

// 获取红包金额
export const receivePacke = (data) => {
	return request({
		url: '/api/receive_packet',
		method: 'POST',
		data
	})
}


//取消订单
export const cancelOrder = (data) => {
	return request({
		url: '/api/cancelOrder',
		method: 'POST',
		data
	})
}

//配置
export const jssdkConfig = (data) => {
	return request({
		url: '/api/jssdkconfig',
		method: 'GET',
		data
	})
}

//授权
export const authorization = (data) => {
	return request({
		url: '/api/wechat/authorizations',
		method: 'POST',
		data
	})
}

//控制设备出货
export const goodShipment = (data) => {
	return request({
		url: '/api/goodShipment',
		method: 'POST',
		data
	})
}

//下单
export const wechatPay = (data) => {
	return request({
		url: '/api/wechatPay',
		method: 'POST',
		data
	})
}

//结果回传详情
export const resultDetails = (data) => {
	return request({
		url: '/api/resultDetails',
		method: 'GET',
		data
	})
}

//提交回传结果
export const resultData = (data) => {
	return request({
		url: '/api/resultData',
		method: 'POST',
		data
	})
}

//上传图片
export const uploadImages = (data) => {
	return request({
		url: '/api/images',
		method: 'POST',
		data
	})
}


//获取回传设置内容
export const resultContent = (data) => {
	return request({
		url: '/api/resultContent',
		method: 'GET',
		data
	})
}

//回传结果列表
export const resultList = (data) => {
	return request({
		url: '/api/resultList',
		method: 'GET',
		data
	})
}

//获取用户信息
export const userInfo = (data) => {
	return request({
		url: '/api/me',
		method: 'GET',
		data
	})
}

//检测点详情
export const detectionDetails = (data) => {
	return request({
		url: '/api/detectionDetails',
		method: 'GET',
		data
	})
}

//检测点列表
export const detectionList = (data) => {
	return request({
		url: '/api/detectionList',
		method: 'GET',
		data
	})
}

//删除订单
export const deleteOrder = (data) => {
	return request({
		url: '/api/deleteOrder',
		method: 'DELETE',
		data
	})
}

//订单详情
export const orderDetails = (data) => {
	return request({
		url: '/api/orderDetails',
		method: 'GET',
		data
	})
}

//订单列表
export const orderList = (data) => {
	return request({
		url: '/api/orderList',
		method: 'GET',
		data
	})
}

//下订单详情
export const orderInformation = (data) => {
	return request({
		url: '/api/orderInformation',
		method: 'POST',
		data
	})
}


//地址详情
export const deleteAddress = (data) => {
	return request({
		url: '/api/deleteAddress',
		method: 'DELETE',
		data
	})
}

//地址详情
export const addressDetails = (data) => {
	return request({
		url: '/api/addressDetails',
		method: 'GET',
		data
	})
}

//地址列表
export const addressList = (data) => {
	return request({
		url: '/api/addressList',
		method: 'GET',
		data
	})
}

//新增地址
export const storeAddress = (data) => {
	return request({
		url: '/api/storeAddress',
		method: 'POST',
		data
	})
}

//获取地区三级联动
export const regions = (data) => {
	return request({
		url: '/api/getRegions',
		method: 'GET',
		data
	})
}


//商品详情
export const goodDetails = (data) => {
	return request({
		url: '/api/goodDetails',
		method: 'GET',
		data
	})
}

//根据分类获取机构商品列表
export const organGoods = (data) => {
	return request({
		url: '/api/organGoods',
		method: 'GET',
		data
	})
}

//获取机构商品分类
export const goodClass = () => {
	return request({
		url: '/api/goodClass',
		method: 'GET'
	})
}

//查看此结果试题
export const viewQuestions = (data) => {
	return request({
		url: '/api/viewQuestions',
		method: 'GET',
		data
	})
}

//风险评估记录列表
export const riskRecords = () => {
	return request({
		url: '/api/riskRecords',
		method: 'GET'
	})
}

//风险评估建议详情
export const adviseDetails = (risk_record_id) => {
	return request({
		url: '/api/adviseDetails',
		method: 'GET',
		data: {
			risk_record_id
		}
	})
}

//提交并返回风险评估快照
export const addRiskRecord = (data) => {
	return request({
		url: '/api/addRiskRecord',
		method: 'POST',
		data
	})
}

//风险评估返回采集信息或试题
export const gathers = () => {
	return request({
		url: '/api/getGathers',
		method: 'GET'
	})
}

//获取验证码
export const sms = (data) => {
	return request({
		url: '/api/sms',
		method: 'POST',
		data
	})
}

//单独验证验证码
export const verification = (data) => {
	return request({
		url: '/api/verificationCode',
		method: 'POST',
		data
	})
}