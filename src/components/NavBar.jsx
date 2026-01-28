import { navItems } from "../constants";

export const NavBar = () => {


  return (
    <header>
      <nav>
        <img src="/logo.svg" alt="Apple logo" />
        <ul>
          {navItems.map((item, index) => (
            <li key={item.label}>
                <a hrew={item.label}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex-center gap-3">
        <button>
            <img src="/search.svg" alt="Search" />
        </button>
        <button>
            <img src="/cart.svg" alt="Cart" />
        </button>
      </div>


    </header>

  );
};
