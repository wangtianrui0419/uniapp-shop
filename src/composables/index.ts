// 封装组合式函数
import type { XtxGuessInstance } from '@/types/components'
import { ref } from 'vue'

// 封装一个获取分页数据的组合式函数（规范都用use开头命名的函数为组合式函数）
export const useGuessList = () => {
  const guessRef = ref<XtxGuessInstance>()
  const onScrolltolower = () => {
    console.log('滚动到底部了')
    guessRef.value?.getMore()
  }
  // 返回ref和事件处理函数
  return {
    guessRef,
    onScrolltolower,
  }
}
