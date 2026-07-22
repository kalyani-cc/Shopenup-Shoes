import Breadcrumb, { type BreadcrumbItem } from "@/components/layout/Breadcrumb";
import type { ReactNode } from "react";

export type StoreBreadcrumbItem = BreadcrumbItem;

type StorePageShellProps = {
  title?: string;
  breadcrumbs?: StoreBreadcrumbItem[];
  children: ReactNode;
  className?: string;
  hideTitle?: boolean;
  showBreadcrumb?: boolean;
};

export default function StorePageShell({
  title = "",
  breadcrumbs = [],
  children,
  className = "",
  hideTitle = false,
  showBreadcrumb = true,
}: StorePageShellProps) {
  const shouldShowBreadcrumb = showBreadcrumb && breadcrumbs.length > 0;

  return (
    <>
      {/* {shouldShowBreadcrumb ? <Breadcrumb items={breadcrumbs} /> : null} */}

      <section className={`pdp-page store-page${className ? ` ${className}` : ""}`}>
        <div className="container-fluid shop-page-container">
          {!hideTitle && title ? (
            <h1 className="store-page-title">{title}</h1>
          ) : null}
          {children}
        </div>
      </section>
    </>
  );
}
