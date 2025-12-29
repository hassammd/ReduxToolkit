import { faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDispatch, useSelector } from "react-redux";
import { decreaseQuantity, increaseCart, removeCart } from "../Store/CartSlice";
import { current } from "@reduxjs/toolkit";

const Cart = () => {
  const selector = useSelector((state) => state.cart.items);
  const itemsCount = selector.length;
  const totalAmunt = selector.reduce((acc, current) => {
    return acc + current.price * current.quantity;
  }, 0);
  const dispatch = useDispatch();
  console.log(selector);
  return (
    <>
      <div className="container">
        {selector.length > 0 ? (
          <div className="cart_page_parent">
            <div className="cart_page_left">
              <div className="cart_header">
                <h3>Shopping Cart</h3>
                <h3>{itemsCount} items</h3>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Product Details</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Total</th>
                    <th>Cancel</th>
                  </tr>
                </thead>
                <tbody>
                  {selector.map((items) => {
                    return (
                      <tr>
                        <td>
                          <div className="cart_product_details">
                            <img
                              className="cart_image"
                              src={items.image}
                              alt=""
                            />
                            <div>
                              <h4>{items.title}</h4>
                              <p>{items.category}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="cart_quantity">
                            <span
                              className="decrease_cart"
                              onClick={() =>
                                dispatch(decreaseQuantity(items.id))
                              }
                            >
                              -
                            </span>
                            <span className="qty_count">{items.quantity}</span>
                            <span
                              className="increase_cart"
                              onClick={() => dispatch(increaseCart(items.id))}
                            >
                              +
                            </span>
                          </div>
                        </td>
                        <td>$ {Math.floor(items.price)}</td>
                        <td>$ {Math.round(items.price * items.quantity)}</td>
                        <td>
                          <FontAwesomeIcon
                            icon={faX}
                            className="cancel_btn"
                            onClick={() => dispatch(removeCart(items.id))}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="order_summary">
              <div className="order_summary_title">
                <h3>Order Summary</h3>
              </div>
              <div className="order_summary_details">
                <p>{itemsCount} items</p>
                <p>$ {Math.floor(totalAmunt)}</p>
              </div>
            </div>
          </div>
        ) : (
          <h2>Add items to Cart</h2>
        )}
      </div>
    </>
  );
};

export default Cart;
