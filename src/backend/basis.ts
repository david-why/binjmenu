import type { APIResponse, RecipeTable } from '../shared/types'

const MINIAPP_TOKEN = process.env.MINIAPP_TOKEN

function assertToken() {
  if (!MINIAPP_TOKEN) {
    throw new Error('MINIAPP_TOKEN is not set')
  }
  return MINIAPP_TOKEN
}

export async function getRecipeTable(locale: string = 'zh'): Promise<APIResponse<RecipeTable>> {
  const token = assertToken()
  const response = await fetch('https://bgbasis.com/api/basis-mini/school/recipe-table', {
    headers: {
      token,
      locale,
    },
  })
  if (!response.ok) {
    throw new Error(`Failed to fetch recipe table: ${response.statusText}`)
  }
  return (await response.json()) as APIResponse<RecipeTable>
}
