import 'bootstrap'

import { createApp, ref } from 'vue'

const app = createApp({
  setup() {
    const x = ref(0)

    return () => (
      <div>
        <h1 className="text-center">Hello, Vue 3!</h1>
        <p className="text-center">x = {x.value}</p>
        <div className="text-center">
          <button className="btn btn-primary" onClick={() => x.value++}>
            Increment
          </button>
        </div>
      </div>
    )
  },
})
app.mount('#app')
