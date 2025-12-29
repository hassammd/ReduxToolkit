import { useEffect } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../Store/ProrductSlice";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { addToCart } from "../Store/CartSlice";
import Shimmer from "../Components/Shimmer";

const Home = () => {
  const { items, status } = useSelector((state) => state.products);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  console.log(status);

  if (status === "loading") {
    return <Shimmer />;
  }
  return (
    <>
      <div className="container">
        <h2>Products</h2>
        <div className="products">
          {items.map((items) => {
            return (
              <>
                <div className="product_card">
                  <figure>
                    <img src={items.image} alt="" />
                  </figure>

                  <div className="star_rating">
                    {new Array(5).fill(null).map((_, index) => {
                      return (
                        <FontAwesomeIcon
                          icon={faStar}
                          style={{
                            color: index < items.rating.rate ? "gold" : "#ccc",
                          }}
                        />
                      );
                    })}
                  </div>
                  <p className="product_catagory">{items.category}</p>
                  <h3>{items.title}</h3>

                  <p className="price">${items.price}</p>
                  <button
                    className="add_to_cart_btn"
                    onClick={() => dispatch(addToCart(items))}
                  >
                    Add to Cart
                  </button>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Home;
