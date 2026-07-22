import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: BreadcrumbProps) {
  if (!items.length) {
    return null;
  }

  return (
    <nav aria-label="breadcrumb" className="store-breadcrumb-bar">
      <div className="container-fluid shop-page-container">
        <ol className="breadcrumb justify-content-center mb-0">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            if (isLast || !item.href) {
              return (
                <li
                  key={`${item.label}-${index}`}
                  className="breadcrumb-item active"
                  aria-current="page"
                >
                  {item.label}
                </li>
              );
            }

            return (
              <li key={`${item.label}-${index}`} className="breadcrumb-item">
                <Link href={item.href}>{item.label}</Link>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
