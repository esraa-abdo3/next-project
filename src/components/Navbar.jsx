
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      {/* Logo */}
      {/* <Link className="navbar-brand fw-bold" href="/Home">
        MyStore
      </Link> */}

      {/* Links */}
      <div className="ms-auto d-flex gap-3">
        <Link
          href="/Home"
          className={`nav-link ${
            pathname === "/" ? "text-warning fw-bold" : "text-light"
          }`}
        >
          Home
        </Link>

        <Link
          href="/products"
          className={`nav-link ${
            pathname === "/products" ? "text-warning fw-bold" : "text-light"
          }`}
        >
          Products
        </Link>

        <Link
          href="/Contact"
          className={`nav-link ${
            pathname === "/contact" ? "text-warning fw-bold" : "text-light"
          }`}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}