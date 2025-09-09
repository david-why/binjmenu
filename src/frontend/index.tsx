import 'bootstrap'

import { createApp, onMounted, ref } from 'vue'
import type { RecipeTable } from '../shared/types'
import { getMenu } from './service'
import MenuView from './components/MenuView'

const app = createApp({
  setup() {
    const menu = ref<RecipeTable>()

    onMounted(async () => {
      menu.value = await getMenu('en')
    })

    return () => (
      <div class="container mt-4">
        <h1>BINJ Menu</h1>
        {!menu.value && <p>Loading...</p>}
        {menu.value && <MenuView menu={menu.value} />}
      </div>
    )
  },
})

app.mount('#app')
