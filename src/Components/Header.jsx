import {
  faBasketShopping,
  faCartArrowDown,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const selector = useSelector((state) => state.cart.items);

  console.log(selector);
  const itemsCount = selector.reduce((acc, current) => {
    return acc + current.quantity;
  }, 0);

  console.log("this is from header", selector);

  return (
    <>
      <div className="navbar">
        <div className="container">
          <header>
            <div>
              <Link to="/">
                <h2 className="logo">LOGO</h2>
              </Link>
            </div>

            <Link to="/cart">
              <div className="cart_icon_wrapper">
                <span className="cart_icon">
                  <FontAwesomeIcon icon={faCartArrowDown} />
                </span>
                <span className="cart_count">{itemsCount}</span>
              </div>
            </Link>
          </header>
        </div>
      </div>
    </>
  );
};
export default Header;
