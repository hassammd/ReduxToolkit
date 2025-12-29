const Shimmer = () => {
  return (
    <>
      <div className="container">
        <h2>Products</h2>
        <div className="shimmer_product_card_wrapper">
          {new Array(8).fill(null).map((items) => {
            return (
              <div className="shimmer_product_card">
                <div className="shimmer_img"></div>
                <div className="shimmer_star"></div>
                <div className="shimmer_product_title"></div>
                <div className="shimmer_product_price"></div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Shimmer;
