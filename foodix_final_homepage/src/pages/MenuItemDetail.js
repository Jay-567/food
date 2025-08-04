// src/pages/MenuItemDetail.js
import React from "react";
import { useParams } from "react-router-dom";

const MenuItemDetail = () => {
  const { slug } = useParams();
  const itemName = slug.replace(/-/g, " ");

  return (
    <div className="menu-detail-page">
      <h2>{itemName}</h2>
      <p>This is the detail page for <strong>{itemName}</strong>.</p>
      {/* You can later map from slug back to image & price */}
    </div>
  );
};

export default MenuItemDetail;
