export interface Dish {
  foodName: string
  pic: string
  allergenRemark: string | null
  allergen: 'YES' | 'NO'
  spicy: 'YES' | 'NO'
}

export interface Meal {
  mealName: string
  dishes: Dish[]
}

export interface WeekMeal {
  weekValue: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'
  week: string // weekValue display name
  meals: Meal[]
}

export interface RecipeTableItem {
  mealType: 'BREAKFAST' | 'LUNCH' | 'DINNER'
  mealTypeValue: string // mealType display name
  weekMeals: WeekMeal[]
}

export type RecipeTable = RecipeTableItem[]

export type APIResponse<T> = {
  code: string // bruh
  data: T
  success: boolean
  fullMessage: string | null
  message: string | null
  type: string
}
