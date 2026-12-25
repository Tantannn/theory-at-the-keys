/** Read an index that must exist; a miss is a bug, so it throws. */
export const itemAt = <T>(list: readonly T[], index: number): T => {
  const item = list[index]
  if (item === undefined) throw new RangeError(`No item at ${index} in a list of ${list.length}`)
  return item
}

export const pickRandom = <T>(list: readonly T[]): T => itemAt(list, Math.floor(Math.random() * list.length))

export const shuffled = <T>(list: readonly T[]): T[] =>
  list
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item)
