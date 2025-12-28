import { createSignal } from "solid-js";
import BuildButton from "./buildButton";
import CategoryOptions from "./categoryOptions";
import PriceRange from "./priceRangeName";

export default function PriceCategorySelector() {
  const [buildName, setBuildName] = createSignal("");
  const [priceRange, setPriceRange] = createSignal({
    minPrice: 150,
    maxPrice: 300,
  });
  const [category, setCategory] = createSignal([]);
  const [storageValue, setStorageValue] = createSignal("");

  async function getRecomendedPcParts() {
    await fetch(`http://localhost:${PORT}/api/recommend`, {
      method: "POST",
      body: JSON.stringify({
        min_price: priceRange().minPrice,
        max_price: priceRange().maxPrice,
        categories: category(),
        storage_size: storageValue(),
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => console.log(json));
  }

  return (
    <div id="buildPc">
      <h2 class="text-2xl font-bold mb-6">Find Your PC </h2>
      <div class="flex justify-center items-center flex-col max-w-full mx-auto mb-12">
        <PriceRange
          setBuildName={setBuildName}
          setPriceRange={setPriceRange}
          setStorageValue={setStorageValue}
        />
        <CategoryOptions setCategory={setCategory} />
        <BuildButton getRecomendedPcParts={getRecomendedPcParts} />
      </div>
    </div>
  );
}
