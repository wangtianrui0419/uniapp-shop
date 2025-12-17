import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

// 创建pinia实例
const pinia = createPinia()
// 使用持久化存储
pinia.use(persist)

// 导出pinia实例
export default pinia

// 模块导入后导出
export * from './modules/member'
export * from './modules/address'
