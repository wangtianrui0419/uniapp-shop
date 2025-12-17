// 类型声明文件
// 组件自动引入，以Xtx开头的组件都自动导入
import XtxSwiper from './XtxSwiper.vue'
import XtxGuess from '@/components/XtxGuess.vue'

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    XtxSwiper: typeof XtxSwiper
    XtxGuess: typeof XtxGuess
  }
}

// 猜你喜欢组件实例类型
export type XtxGuessInstance = InstanceType<typeof XtxGuess>
