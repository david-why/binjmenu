import { defineComponent, ref } from 'vue'
import type { RecipeTableItem } from '../../shared/types'
import WeekMealView from './WeekMealView'

export default defineComponent({
  props: {
    item: {
      type: Object as () => RecipeTableItem,
      required: true,
    },
  },
  setup(props) {
    const activeWeekValue = ref(props.item.weekMeals[0]?.weekValue || 'MONDAY')
    return () => (
      <>
        <ul class="nav nav-tabs" role="tablist">
          {props.item.weekMeals.map((item) => (
            <li class="nav-item" role="presentation" key={item.weekValue}>
              <button
                class={`nav-link${activeWeekValue.value === item.weekValue ? ' active' : ''}`}
                type="button"
                role="tab"
                onClick={() => (activeWeekValue.value = item.weekValue)}
              >
                {item.week}
              </button>
            </li>
          ))}
        </ul>
        <div class="tab-content">
          {props.item.weekMeals.map((item) => (
            <div
              class={`mt-2 tab-pane fade${activeWeekValue.value === item.weekValue ? ' show active' : ''}`}
              role="tabpanel"
              key={item.weekValue}
            >
              <WeekMealView weekMeal={item} />
            </div>
          ))}
        </div>
      </>
    )
  },
})
