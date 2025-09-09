import type { BunRequest } from 'bun'
import { getRecipeTable } from './basis'

export async function getMenu(req: BunRequest) {
  const query = new URL(req.url).searchParams
  const locale = query.get('locale') || 'zh'
  const data = await getRecipeTable(locale)
  return Response.json(data)
}
