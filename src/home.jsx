
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  RefreshCw
} from "lucide-react";

import ProductCard from "./ProductCard";

import {
  fetchProducts,
  fetchCategories
} from "./productSlice";

import {
  selectCategories,
  selectProductError,
  selectProductStatus,
  selectVisibleProducts
} from "./ProductsSelectors";

export default function Home() {

  const dispatch = useDispatch();

  const status = useSelector(selectProductStatus);
  const error = useSelector(selectProductError);
  const categories = useSelector(selectCategories);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(1000);

  const filters = useMemo(
    () => ({
      search,
      category,
      sort,
      maxPrice
    }),
    [search, category, sort, maxPrice]
  );

  const products = useSelector((state) =>
    selectVisibleProducts(state, filters)
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }

    dispatch(fetchCategories());
  }, [dispatch, status]);

  return (
    <>
      <section className="hero">

        <div className="hero-content">

          <span className="eyebrow">
            <Sparkles size={15} />
            THE EVERYDAY SHOPPING EDIT
          </span>

          <h1>
            Find your next
            <br />
            <span>favourite thing.</span>
          </h1>

          <p>
            Fresh finds, feel-good prices,
            and little upgrades for every day.
          </p>

          <a href="#shop" className="primary-button">
            Explore collection →
          </a>

          <div className="hero-note">
            ✦ Curated picks. Simple shopping. Happy you.
          </div>

        </div>

        <div className="hero-art">

          <div className="hero-circle"></div>

          <div className="hero-card hero-card-one">
            <span>NEW SEASON</span>
            <b>Style<br />your day.</b>
            <i>✦</i>
          </div>

          <div className="hero-card hero-card-two">
            <span>GOOD FINDS</span>
            <b>Little things.<br />Big joy.</b>
            <i>♡</i>
          </div>

          <div className="floating-star">✳</div>

        </div>
      </section>

      <main id="shop" className="shop-section">

        <div className="section-heading">
          <div>
            <span className="eyebrow purple">
              THE COLLECTION
            </span>

            <h2>
              Shop the <span>good stuff.</span>
            </h2>
          </div>

          <p>
            Thoughtful picks for your wishlist.
          </p>
        </div>

        <div className="filter-panel">

          <label className="search-box">
            <Search size={18} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
            />
          </label>

          <label className="select-wrap">
            <SlidersHorizontal size={17} />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All categories</option>

              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to high</option>
            <option value="price-high">Price: High to low</option>
            <option value="rating">Top rated</option>
            <option value="name">Name A-Z</option>
          </select>

          <label className="price-filter">
            Max price <b>${maxPrice}</b>

            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(Number(e.target.value))
              }
            />
          </label>

        </div>

        {status === "loading" && (
          <div className="status-panel">
            <div className="spinner"></div>
            <h3>Finding lovely things...</h3>
            <p>Loading products from Fake Store API.</p>
          </div>
        )}

        {status === "failed" && (
          <div className="status-panel error-panel">
            <h3>Oops! The store is taking a break.</h3>
            <p>{error || "Could not fetch products."}</p>

            <button
              className="primary-button"
              onClick={() => dispatch(fetchProducts())}
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        )}

        {status === "succeeded" && products.length === 0 && (
          <div className="status-panel">
            <h3>No products found</h3>
            <p>Try another search or adjust your filters.</p>

            <button
              className="outline-button"
              onClick={() => {
                setSearch("");
                setCategory("all");
                setMaxPrice(1000);
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        {status === "succeeded" && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </main>
    </>
  );
}
