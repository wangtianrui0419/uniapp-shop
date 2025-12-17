// 添加拦截器
/* 请求拦截：
  1、请求基地址
  2、超时时间
  3、携带请求头信息（标识）
  4、携带token
 */
import { useMemberStore } from '@/stores'

const baseURL = 'https://pcapi-xiaotuxian-front-devtest.itheima.net'

// 请求前的拦截器
const httpInterceptor = {
  // invoke:拦截前触发的函数
  invoke(options: UniApp.RequestOptions) {
    // 如果请求地址是完整的就不需要加上基地址
    if (!options.url.startsWith('http')) {
      options.url = baseURL + options.url
    }
    // 设置超时时间，在options参数里面的timeout选项
    options.timeout = 10000
    // 请求头 如果请求原本就有带请求头，要带上
    options.header = {
      ...options.header,
      // 添加后端的要求，标记来源是小程序
      'source-client': 'miniapp',
    }
    //token
    const memberStore = useMemberStore()
    const token = memberStore.profile?.token
    if (token) {
      // 给对象添加Authorization属性
      options.header.Authorization = token
    }
    // console.log(options)
  },
}

// 拦截request请求
uni.addInterceptor('request', httpInterceptor)
// 拦截uploadFile请求
uni.addInterceptor('uploadFile', httpInterceptor)

/* 
  异步请求函数，要返回一个promise对象。
  uniapp拦截器还不完善，响应拦截器对类型支持不友好，在这里要要求返回数据的类型
  并且安卓和ios不支持axios
  封装promise，处理响应结果。分为成功和失败两种情况处理
  */
// 定义返回数据的类型接口
interface Data<T> {
  code: string
  msg: string
  result: T
}
// 异步请求实例
export const http = <T>(options: UniApp.RequestOptions) => {
  return new Promise<Data<T>>((resolve, reject) => {
    // 在这里面写uni请求函数
    uni.request({
      ...options,
      // 收到开发者服务器成功返回的回调函数
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          // 成功响应，拿到数据
          // 断言
          resolve(res.data as Data<T>)
        } else if (res.statusCode === 401) {
          // 用户无权限错误（token错误），要调用reject
          // 清空用户信息
          const memberStore = useMemberStore()
          memberStore.clearProfile()
          // 跳转登录页
          uni.navigateTo({ url: '/pages/login/login' })
          // 停止向下执行
          reject(res)
        } else {
          // 其他错误
          uni.showToast({
            icon: 'none',
            title: (res.data as Data<T>).msg || '请求失败',
          })
          reject(res)
        }
      },
      // 网络错误，服务器无法连接
      fail(err) {
        uni.showToast({
          icon: 'none',
          title: '网络错误，换个网络试试',
        })
        reject(err)
      },
    })
  })
}
