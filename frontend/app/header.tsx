import Link from "next/link";
import { Icon } from "./icons";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" href="/" aria-label="Bazap home">
          bazap<span>.</span>
        </Link>
        <div className="site-search">
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search for products, categories and more"
          />
          <span className="search-icon"><Icon name="search" size={21} /></span>
        </div>
        <span className="cart-placeholder">
          <Icon name="bag" size={23} />
          <span>Cart</span>
        </span>
      </div>
    </header>
  );
}
