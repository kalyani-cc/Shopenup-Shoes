"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useCustomer, useSignout } from "@/hooks/customer";
import { useAppContext } from "@/context/AppContext";
import { useDefaultCountryCode } from "@/hooks/useDefaultCountryCode";
import StorePageShell from "@/components/layout/StorePageShell";
import ProfileOrders from "@/modules/profile/components/ProfileOrders";
import ProfileAddresses from "@/modules/profile/components/ProfileAddresses";
import ProfilePasswordReset from "@/modules/profile/components/ProfilePasswordReset";

type AccountTabParam = "orders" | "addresses";

function activateAccountTab(tabId: string) {
  const tabButton = document.getElementById(tabId);
  if (!tabButton || typeof window === "undefined") return;

  const bootstrap = (
    window as Window & {
      bootstrap?: {
        Tab: {
          getOrCreateInstance: (el: Element) => { show: () => void };
        };
      };
    }
  ).bootstrap;

  if (bootstrap?.Tab) {
    bootstrap.Tab.getOrCreateInstance(tabButton).show();
  } else {
    tabButton.click();
  }
}

export default function MyAccountPanel() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const countryCode = useDefaultCountryCode();
  const { isLoggedIn, isLoading, resetAppState } = useAppContext();
  const { data: customer, isLoading: customerLoading } = useCustomer();
  const { mutate: signout, isPending: signingOut } = useSignout();

  useEffect(() => {
    const tab = searchParams.get("tab") as AccountTabParam | null;
    if (tab === "orders") {
      activateAccountTab("orders-tab");
    } else if (tab === "addresses") {
      activateAccountTab("addresses-tab");
    }
  }, [searchParams]);

  const handleLogout = () => {
    signout(countryCode, {
      onSuccess: async () => {
        await resetAppState();
        router.push("/account-login");
      },
    });
  };

  if (isLoading || customerLoading) {
    return (
      <StorePageShell
        title="My Account"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "My Account" },
        ]}
        hideTitle
      >
        <p className="pdp-status">Loading account...</p>
      </StorePageShell>
    );
  }

  if (!isLoggedIn || !customer) {
    return (
      <StorePageShell
        title="My Account"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "My Account" },
        ]}
        hideTitle
      >
        <div className="store-empty-state">
          <p>Please log in to view your account.</p>
          <Link href="/account-login" className="store-btn-primary">
            Login
          </Link>
        </div>
      </StorePageShell>
    );
  }

  const fullName = [customer.first_name, customer.last_name]
    .filter(Boolean)
    .join(" ");

  return (
    <StorePageShell
      title="My Account"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "My Account" },
      ]}
      hideTitle
    >
      <div className="row g-4 store-account-layout">
        <div className="col-12 col-lg-3">
          <nav
            className="store-account-nav nav nav-tabs"
            id="nav-tab"
            role="tablist"
          >
            <button
              className="nav-link active"
              id="dashboad-tab"
              data-bs-toggle="tab"
              data-bs-target="#dashboad"
              type="button"
              role="tab"
              aria-controls="dashboad"
              aria-selected="true"
            >
              Dashboard
            </button>
            <button
              className="nav-link"
              id="addresses-tab"
              data-bs-toggle="tab"
              data-bs-target="#addresses"
              type="button"
              role="tab"
              aria-controls="addresses"
              aria-selected="false"
            >
              Addresses
            </button>
            <button
              className="nav-link"
              id="orders-tab"
              data-bs-toggle="tab"
              data-bs-target="#orders"
              type="button"
              role="tab"
              aria-controls="orders"
              aria-selected="false"
            >
              Orders
            </button>
            <button
              className="nav-link store-account-logout"
              type="button"
              disabled={signingOut}
              onClick={handleLogout}
            >
              {signingOut ? "Logging out..." : "Logout"}
            </button>
          </nav>
        </div>

        <div className="col-12 col-lg-9">
          <div className="store-account-content tab-content" id="nav-tabContent">
            <div
              className="tab-pane fade show active"
              id="dashboad"
              role="tabpanel"
              aria-labelledby="dashboad-tab"
            >
              <div className="store-account-panel">
                <h2 className="store-panel-title">Dashboard</h2>
                <p className="store-welcome">
                  Hello, <strong>{fullName || customer.email}</strong>
                </p>
                <p className="store-panel-text">
                  From your account dashboard you can view your orders, manage
                  your addresses, and update your account details.
                </p>
                <dl className="store-meta-list">
                  <div>
                    <dt>Email</dt>
                    <dd>{customer.email}</dd>
                  </div>
                  {customer.phone ? (
                    <div>
                      <dt>Phone</dt>
                      <dd>{customer.phone}</dd>
                    </div>
                  ) : null}
                </dl>
                <ProfilePasswordReset />
              </div>
            </div>

            <div
              className="tab-pane fade"
              id="addresses"
              role="tabpanel"
              aria-labelledby="addresses-tab"
            >
              <div className="store-account-panel">
                <ProfileAddresses />
              </div>
            </div>

            <div
              className="tab-pane fade"
              id="orders"
              role="tabpanel"
              aria-labelledby="orders-tab"
            >
              <div className="store-account-panel">
                <ProfileOrders />
              </div>
            </div>
          </div>
        </div>
      </div>
    </StorePageShell>
  );
}
