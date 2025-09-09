import type { APIResponse, RecipeTable } from '../shared/types'

export async function getMenu(
  locale: string = 'zh',
  { signal }: { signal?: AbortSignal } = {},
): Promise<RecipeTable> {
  const res = await fetch(`/api/menu?locale=${locale}`, { signal })
  const data = (await res.json()) as APIResponse<RecipeTable>
  if (!data.success) {
    throw new Error('Error: ' + (data.message ?? 'Failed to fetch menu'))
  }
  return data.data
}
