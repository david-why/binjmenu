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
                <div class="col-6 col-md-4 col-lg-3">
                  <div class="card mb-2" key={dish.foodName}>
                    <div class="ratio ratio-1x1">
                      <img
                        src={
                          dish.pic ||
                          'https://hc-cdn.hel1.your-objectstorage.com/s/v3/3835e6f08714b91e0b2897389d1bdd0aa115d026_placeholder.png'
                        }
                        class="card-img-top object-fit-cover"
                        alt={dish.foodName}
                      />
                    </div>
                    <div class="card-body">
                      <h5 class={`card-title${dish.allergen === 'YES' ? ' text-danger' : ''}`}>
                        {dish.foodName}
                        {dish.spicy === 'YES' ? '🌶' : ''}
                      </h5>
                      <p class="card-text">
                        {dish.allergenRemark ? `⚠️ ${dish.allergenRemark}` : ''}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <hr />
          </>
        ))}
      </>
    )
  },
})
