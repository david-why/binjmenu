import type { BunRequest } from 'bun'
import { getRecipeTable } from './basis'
import type { APIResponse, RecipeTable } from '../shared/types'

const menuCache: Record<string, { time: number; data: APIResponse<RecipeTable> }> = {}

export async function getMenu(req: BunRequest) {
  const query = new URL(req.url).searchParams
  const locale = query.get('locale') || 'zh'
  if (menuCache[locale] && Date.now() - menuCache[locale].time < 20 * 60 * 1000) {
    return Response.json(menuCache[locale].data)
  }
  const data = await getRecipeTable(locale)
  menuCache[locale] = { time: Date.now(), data }
  return Response.json(data)
}
