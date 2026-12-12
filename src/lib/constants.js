export const PIZZA_CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export const CATEGORY_CARDS = [
  {
    name: "Classic Pizzas",
    slug: "classic",
    subtitle: "Hand-stretched heritage dough & San Marzano sauce",
    badge: "Most Popular",
    accent: "bg-red-50 text-red-700 border-red-200",
  },
  {
    name: "Vegetarian Pizzas",
    slug: "vegetarian",
    subtitle: "Garden-fresh basil, roasted peppers & fior di latte",
    badge: "Fresh Picks",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Meat Lovers",
    slug: "meat",
    subtitle: "Crispy pepperoni, smoky sausage & wood-roasted meats",
    badge: "Hearty",
    accent: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    name: "Specialty / Gourmet Pizzas",
    slug: "specialty",
    subtitle: "Chef signatures with truffle cream & hot honey",
    badge: "Chef's Craft",
    accent: "bg-orange-50 text-orange-700 border-orange-200",
  },
  {
    name: "Sides & Appetizers",
    slug: "sides",
    subtitle: "Garlic knots, wood-fired wings & crispy focaccia",
    badge: "Shareables",
    accent: "bg-yellow-50 text-yellow-800 border-yellow-200",
  },
  {
    name: "Beverages & Desserts",
    slug: "beverages",
    subtitle: "Artisan sodas, tiramisu & sweet cinnamon bites",
    badge: "Sweet Finish",
    accent: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

export const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  accepted: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-red-100 text-red-800 border-red-200",
  cancelled: "bg-stone-200 text-stone-700 border-stone-300",
  inactive: "bg-stone-200 text-stone-700 border-stone-300",
  paid: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

export function getDashboardHomeByRole(role) {
  if (role === "admin") return "/dashboard/admin";
  if (role === "vendor") return "/dashboard/vendor";
  return "/dashboard/customer";
}
