import React, { useContext } from "react";
import "./CSS/ShopCate.css";
import { ShopContext } from "../context/ShopContext";
import { RiArrowDropDownLine } from "react-icons/ri";
import Item from "../component/Item/Item";

export default function ShopCate(props) {
  const { all_product } = useContext(ShopContext);
  return (
    <div className="shop-cate">
      <img className="shopcate-banner" src={props.banner} alt="" />

      <div className="shopcate-indexSort">
        <p>
          <span> Showing 1-12</span> out of 36 products
        </p>

        <div className="shopcate-sort">
          Sort by: <RiArrowDropDownLine />
        </div>
      </div>
      <div className="shopcate-products">
        {all_product.map((item, i) => {
          if (props.category === item.category) {
            return (
              <Item
                key={i}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            );
          } else {
            return null;
          }
        })}
      </div>
      <div className="shopcate-Loadmore">
        Explore More
      </div>
    </div>
  );
}
