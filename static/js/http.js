import {
	config
} from "./config";
export const request = ({
	url = "",
	data = {},
	method = "get"
}) => {
	return new Promise((resolve, reject) => {
		_request(url, resolve, reject, data, method)
	})
}

const _request = (url, resolve, reject, data = {}, method = 'GET') => {
	data.organ_id = sessionStorage.getItem("organId")
	data.token = uni.getStorageSync("token")
	// data.organ_id = 1
	// data.token =
	// 	"eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczpcL1wvanpqLWdsLml3czM2NS5jbiIsImlhdCI6MTcwMjUzMzE4NywiZXhwIjoxNzM0MDY5MTg3LCJuYmYiOjE3MDI1MzMxODcsImp0aSI6IkhSd3VJbDdFUURFb0NCTW0iLCJzdWIiOjQ5LCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3Iiwicm9sZSI6InVzZXIifQ.35tK7KdEGl2zJaeE8R9XusfjHycqUvjYz7QLlJuN1RA"
	uni.request({
		url: config.base_url + url,
		data: data,
		method: method,
		timeout: 200000,
		header: {
			'content-type': 'application/json'
		},
		success: res => {

			if (res.statusCode.toString().startsWith('2')) {
				resolve(res)
			} else if (res.statusCode.toString().startsWith('5')) {
				uni.showToast({
					title: '系统繁忙，请稍后再试~',
					icon: 'none'
				})
				reject(res)
			} else if (res.data.errors) {
				uni.showToast({
					title: res.data.errors[Object.keys(res.data.errors)[0]][0],
					icon: "none"
				})
			} else if (res.statusCode == 401) {
				uni.removeStorageSync("token")
				// uni.navigateTo({
				// 	url: "/pages/auth/auth"
				// })
				reject(res)
			} else {
				uni.showToast({
					title: res.data.message,
					icon: 'none'
				})
				reject(res)
			}
		},
		fail: err => {
			console.log(err, "err")
			uni.showToast({
				title: '网络错误，请稍后再试~',
				icon: 'none'
			})
			reject(err)
		}
	})
}