import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import SearchFilter from "../../components/SearchFilter/SearchFilter";
import Loader from "../../components/Loader/Loader";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 8;

  useEffect(() => {
    fetch(
      "https://fakestoreapi.com/products"
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let temp = [...products];

    if (search) {
      temp = temp.filter((item) =>
        item.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (category) {
      temp = temp.filter(
        (item) =>
          item.category === category
      );
    }

    if (sort === "low") {
      temp.sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "high") {
      temp.sort(
        (a, b) => b.price - a.price
      );
    }

    setFiltered(temp);
    setCurrentPage(1);
  }, [
    search,
    category,
    sort,
    products,
  ]);

  const categories = [
    ...new Set(
      products.map(
        (item) => item.category
      )
    ),
  ];

  if (loading) {
    return <Loader />;
  }

  const lastIndex =
    currentPage * itemsPerPage;

  const firstIndex =
    lastIndex - itemsPerPage;

  const currentProducts =
    filtered.slice(
      firstIndex,
      lastIndex
    );

  return (
    <>

      <div className="shop-banner">
        <div className="banner-content">
          <h1>
            Shop Collection
          </h1>

          <p>
            Discover the latest
            fashion, electronics,
            jewelry and more.
          </p>

          <button className="shop-btn">
            Explore Now
          </button>
        </div>
      </div>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        categories={categories}
      />

      <div className="products-grid">
        {currentProducts.length >
        0 ? (
          currentProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )
        ) : (
          <h2
            style={{
              textAlign:
                "center",
              width: "100%",
            }}
          >
            No Products Found
          </h2>
        )}
      </div>

      {filtered.length >
        itemsPerPage && (
        <div className="pagination">
          {[
            ...Array(
              Math.ceil(
                filtered.length /
                  itemsPerPage
              )
            ),
          ].map((_, index) => (
            <button
              key={index}
              className={
                currentPage ===
                index + 1
                  ? "active-page"
                  : ""
              }
              onClick={() =>
                setCurrentPage(
                  index + 1
                )
              }
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export default Products;