interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: Record<string, unknown>
}

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

const BASE_URL = 'http://localhost:8080'

/**
 * 封装 uni.request，统一处理 token 和错误
 */
export async function request<T>(options: RequestOptions): Promise<ApiResponse<T>> {
  const token = uni.getStorageSync('token')

  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data,
      header: {
        Authorization: token ? `Bearer ${token}` : '',
        'Content-Type': 'application/json',
      },
      success(res) {
        const data = res.data as ApiResponse<T>

        if (data.code === 401) {
          uni.removeStorageSync('token')
          uni.navigateTo({ url: '/pages/login/login' })
          reject(new Error('未登录'))
          return
        }

        if (data.code !== 200) {
          uni.showToast({ title: data.message || '请求失败', icon: 'none' })
          reject(new Error(data.message))
          return
        }

        resolve(data)
      },
      fail(err) {
        uni.showToast({ title: '网络异常', icon: 'none' })
        reject(err)
      },
    })
  })
}
