export const typedParamFromUrl = <T extends string,>(
  searchParams: URLSearchParams,
  validValues: readonly T[],
  defaultValue: T,
  paramName: string,
): T => {
  const tabValue = searchParams.get(paramName,)

  if (tabValue !== null && validValues.includes(tabValue as T,)) {
    return tabValue as T
  }

  return defaultValue
}
