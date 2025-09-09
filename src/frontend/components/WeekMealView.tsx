import { defineComponent } from 'vue'
import type { WeekMeal } from '../../shared/types'

export default defineComponent({
  props: {
    weekMeal: {
      type: Object as () => WeekMeal,
      required: true,
    },
  },
  setup(props) {
    return () => (
      <>
        {props.weekMeal.meals.map((meal) => (
          <>
            <p class="text-secondary" key={meal.mealName}>
              {meal.mealName}
            </p>
            <div class="row">
              {meal.dishes.map((dish) => (
                <div class="col-3">
                  <div class="card mb-2" key={dish.foodName}>
                    <div class="ratio ratio-1x1">
                      <img src={dish.pic} class="card-img-top object-fit-cover" alt={dish.foodName} />
                    </div>
                    <div class="card-body">
                      <p class="card-text"></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <hr/>
          </>
        ))}
      </>
    )
  },
})
