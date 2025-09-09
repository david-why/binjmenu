import { defineComponent, ref } from 'vue'
import type { RecipeTable } from '../../shared/types'
import RecipeItemView from './RecipeItemView'

export default defineComponent({
  props: {
    menu: {
      type: Array as () => RecipeTable,
      required: true,
    },
  },
  setup(props) {
    const activeMealType = ref('BREAKFAST')

    return () => (
      <>
        <ul class="nav nav-pills" role="tablist">
          {props.menu.map((item) => (
            <li class="nav-item" role="presentation" key={item.mealType}>
              <button
                class={`nav-link${activeMealType.value === item.mealType ? ' active' : ''}`}
                type="button"
                role="tab"
                onClick={() => (activeMealType.value = item.mealType)}
              >
                {item.mealTypeValue}
              </button>
            </li>
          ))}
        </ul>
        <div class="tab-content">
          {props.menu.map((item) => (
            <div
              class={`mt-2 tab-pane fade${activeMealType.value === item.mealType ? ' show active' : ''}`}
              role="tabpanel"
              key={item.mealType}
            >
              <RecipeItemView item={item} />
            </div>
          ))}
        </div>
      </>
    )
  },
})
