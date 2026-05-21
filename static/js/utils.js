export const getIndexbyCode = (data, code) => {
	//设置结果
	var result = 0;
	for (let i = 0; i < data.length; i++) {
		if (data[i].code == code) {
			result = i;
			return result;
		} else {
			if (data[i].sub && data[i].sub.length > 0) {
				let result = getIndexbyCode(data[i].sub, code);
				if (result) {
					return result;
				}
			}
		}
	}
	return result;
}

// 获取url的参数
export const getUrlCode = (variable) => {
	var query = window.location.search.substring(1);
	var vars = query.split("&");
	for (var i = 0; i < vars.length; i++) {
		var pair = vars[i].split("=");
		if (pair[0] == variable) {
			return pair[1];
		}
	}
	return "";
}
