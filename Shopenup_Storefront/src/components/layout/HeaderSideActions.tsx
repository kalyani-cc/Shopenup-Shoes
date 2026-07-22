"use client";

import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import { useCartWithSync } from "@/hooks/cart";
import { useWishlist } from "@/hooks/useWishlist";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

export default function HeaderSideActions() {
  const { isLoggedIn, cartItemCount, favouriteCount } = useAppContext();

  useCartWithSync({ enabled: true });
  useWishlist();

  return (
    <div className="header-side-actions d-none d-lg-flex">
      <button
        className="side-action-btn"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#AsideOffcanvasCart"
        aria-label="Open cart"
      >
        <FaShoppingCart />
        {cartItemCount > 0 && (
          <span className="side-count">{cartItemCount}</span>
        )}
      </button>

      <Link
        href={isLoggedIn ? "/product-wishlist" : "/account-login"}
        className="side-action-btn"
        aria-label="Wishlist"
      >
        <FaHeart />
        {favouriteCount > 0 && (
          <span className="side-count">{favouriteCount}</span>
        )}
      </Link>

      <Link
        href={isLoggedIn ? "/my-account" : "/account-login"}
        className="side-action-btn"
        aria-label="Account"
      >
        <FaUser />
      </Link>
    </div>
  );
}
