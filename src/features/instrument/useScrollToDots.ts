import { useEffect, type RefObject } from 'react'

/** On phones the instrument is wider than the screen: when most dots are out of view, center them. */
export const useScrollToDots = (scrollerRef: RefObject<HTMLElement | null>, dots: ReadonlyMap<unknown, unknown>) => {
  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller || dots.size === 0 || scroller.scrollWidth <= scroller.clientWidth) return
    const view = scroller.getBoundingClientRect()
    const centers = [...scroller.querySelectorAll('[data-dot]')].map((dot) => {
      const { left, width } = dot.getBoundingClientRect()
      return left + width / 2
    })
    const inView = centers.filter((x) => x > view.left && x < view.right)
    if (centers.length === 0 || inView.length > centers.length / 2) return
    const middle = (Math.min(...centers) + Math.max(...centers)) / 2
    scroller.scrollLeft += middle - (view.left + view.width / 2)
  }, [scrollerRef, dots])
}
