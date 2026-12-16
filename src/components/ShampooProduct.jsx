import React from "react";

export default function ShampooProduct(props) {
  return (<div>
    <div>{props.name}</div>
        <div>${props.price}</div>

    <div><button className="bg-blue-500 text-white p-2 ">Add to Cart</button></div>
ī
    </div>)
}
