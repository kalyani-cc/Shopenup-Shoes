"use client";

import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import { useCartWithSync } from "@/hooks/cart";
import { useWishlist } from "@/hooks/useWishlist";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

export default function HeaderActions() {
  const { isLoggedIn, cartItemCount, favouriteCount } = useAppContext();

  useCartWithSync({ enabled: true });
  useWishlist();

  return (
    <>
      <button
        type="button"
        className="header-search-box d-none d-lg-flex"
        data-bs-toggle="offcanvas"
        data-bs-target="#AsideOffcanvasSearch"
        aria-label="Search"
      >
        <span>Search</span>
        <i className="fa fa-arrow-right" aria-hidden="true" />
      </button>

      <div className="header-mobile-actions d-flex d-lg-none">
        <button
          type="button"
          className="header-mobile-action-btn"
          data-bs-toggle="offcanvas"
          data-bs-target="#AsideOffcanvasSearch"
          aria-label="Search"
        >
          <i className="fa fa-search" aria-hidden="true" />
        </button>

        <button
          className="header-mobile-action-btn"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#AsideOffcanvasCart"
          aria-label="Open cart"
        >
          <FaShoppingCart />
          {cartItemCount > 0 && (
            <span className="mobile-action-count">{cartItemCount}</span>
          )}
        </button>

        <Link
          href={isLoggedIn ? "/product-wishlist" : "/account-login"}
          className="header-mobile-action-btn"
          aria-label="Wishlist"
        >
          <FaHeart />
          {favouriteCount > 0 && (
            <span className="mobile-action-count">{favouriteCount}</span>
          )}
        </Link>

        <Link
          href={isLoggedIn ? "/my-account" : "/account-login"}
          className="header-mobile-action-btn"
          aria-label="Account"
        >
          <FaUser />
        </Link>
      </div>
    </>
  );
}
