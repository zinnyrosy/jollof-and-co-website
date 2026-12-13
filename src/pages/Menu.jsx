import { useState } from "react";
import { DISHES, CATEGORIES } from "../data/dishes";
import CategoryFilter from "../components/menuComponent/CategoryFilter";
import SearchBox from "../components/menuComponent/SearchBox";
import DishCard from "../components/menuComponent/DishCard";
import DishModal from "../components/menuComponent/DishModal";
import "../assets/css/menu.css";
import { usePageTitle } from "../utils/usePageTitle";

function Menu() {
  usePageTitle("Menu");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedDish, setSelectedDish] = useState(null);

  const filteredDishes = DISHES.filter((dish) => {
    const matchesCategory = category === "All" || dish.category === category;
    const matchesSearch = dish.name
      .toLowerCase()
      .includes(search.toLowerCase().trim());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="menu-page">
      <h1 className="menu-title">Our Menu</h1>

      <SearchBox value={search} onChange={setSearch} />

      <CategoryFilter
        categories={CATEGORIES}
        active={category}
        onChange={setCategory}
      />

      {filteredDishes.length === 0 ? (
        <p className="no-dishes">No dishes found.</p>
      ) : (
        <div className="menu-grid">
          {filteredDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onOpen={() => setSelectedDish(dish)}
            />
          ))}
        </div>
      )}

      {selectedDish && (
        <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
      )}
    </section>
  );
}

export default Menu;
