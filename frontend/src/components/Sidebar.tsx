import { Boxes, ChartNoAxesCombined, Home, SidebarClose, SidebarOpen, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

type props = {
  children: React.ReactNode;
};

const Sidebar = ({ children }: props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <div className="drawer lg:drawer-open flex-1 min-h-0">
      <input id="sidebar-toggle" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content">
        {/* Page content here */}
        <div className="p-4">{children}</div>
      </div>

      <div className="drawer-side overflow-visible h-full">
        <label htmlFor="sidebar-toggle" aria-label="close sidebar" className="drawer-overlay"></label>
        <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-52">
          {/* Sidebar content here */}
          <ul className="menu w-full grow space-y-2">
            <li>
              <Link to={""} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Homepage">
                <Home size={18} />
                <span className="is-drawer-close:hidden">Homepage</span>
              </Link>
            </li>

            <li>
              <Link to={"customers"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Customers">
                <Users size={18} />
                <span className="is-drawer-close:hidden">Customers</span>
              </Link>
            </li>

            <li>
              <Link to={"products"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Products">
                <Boxes size={18} />
                <span className="is-drawer-close:hidden">Products</span>
              </Link>
            </li>

            <li>
              <Link to={"sales"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Sales">
                <ChartNoAxesCombined size={18} />
                <span className="is-drawer-close:hidden">Sales</span>
              </Link>
            </li>
          </ul>
          <label
            htmlFor="sidebar-toggle"
            aria-label="open sidebar"
            className="cursor-pointer p-1 bg-base-200 rounded-full absolute right-0 top-1/2 translate-x-1/2"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {/* Sidebar toggle icon */}
            {isOpen ? <SidebarClose size={16} /> : <SidebarOpen size={16} />}
          </label>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
