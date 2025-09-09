import 'bootstrap'

import { createApp, onMounted, onWatcherCleanup, ref, watch } from 'vue'
import type { RecipeTable } from '../shared/types'
import { getMenu } from './service'
import MenuView from './components/MenuView'

const app = createApp({
  setup() {
    const menu = ref<RecipeTable>()
    const language = ref<'en' | 'zh'>('en')

    const errorMessage = ref('')

    watch(
      language,
      async () => {
        menu.value = undefined
        const controller = new AbortController()
        onWatcherCleanup(() => controller.abort())
        try {
          menu.value = await getMenu(language.value, { signal: controller.signal })
        } catch (e) {
          if (e instanceof Error && e.name === 'AbortError') return
          errorMessage.value = (e as any).message || 'An unknown error occurred.'
        }
      },
      { immediate: true },
    )

    return () => (
      <div class="container mt-4">
        <h1>BINJ Menu</h1>
        <nav class="nav nav-underline mb-2">
          <button
            class={`nav-link${language.value === 'en' ? ' active' : ''}`}
            onClick={() => (language.value = 'en')}
          >
            en
          </button>
          <button
            class={`nav-link${language.value === 'zh' ? ' active' : ''}`}
            onClick={() => (language.value = 'zh')}
          >
            中文
          </button>
        </nav>
        {errorMessage.value && <div class="alert alert-danger">{errorMessage.value}</div>}
        {!menu.value && <p>Loading...</p>}
        {menu.value && <MenuView menu={menu.value} />}
      </div>
    )
  },
})

app.mount('#app')
