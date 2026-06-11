import { NavLink } from "react-router-dom";
import { useState } from "react";

import { RiArrowLeftDoubleLine } from "react-icons/ri";
import { HiArrowTrendingUp } from "react-icons/hi2";
import { FaRegEdit } from "react-icons/fa";
import { MdContentPasteSearch } from "react-icons/md";

import logo from "../../assets/preproute-logo.svg";

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);

    const menus = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: <HiArrowTrendingUp size={20} />,
    },
    {
      label: "Test Creation",
      path: "/tests/create",
      icon: <FaRegEdit size={20} />,
    },
    {
      label: "Test Tracking",
      path: "/tracking",
      icon: <MdContentPasteSearch size={20} />,
    },
  ];

  return (
    <aside  
        className={`
            bg-white border-r border-r-gray-300 transition-all duration-300
            ${collapsed ? "w-[40px]" : "w-[220px]"}
        `}
    >

        <div className="h-full flex flex-col">
            {/* Logo */}
            <div className="h-[80px] px-2 flex items-center justify-center gap-2">
                {!collapsed && (
                    <img
                    src={logo}
                    alt="logo"
                    className="h-10"
                    />
                )}

                <button
                    onClick={() =>
                    setCollapsed(!collapsed)
                    }
                    className="cursor-pointer"
                >
                    <RiArrowLeftDoubleLine size={30} />
                </button>
            </div>

            {/* Menus */}
            <nav className="px-1! py-3! space-y-2">
                {menus.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `
                            flex items-center gap-3
                            px-3!
                            h-12 rounded-md text-[16px] font-medium
                            transition-all
                            ${
                            isActive
                                ? "bg-[#F8FAFF] text-[#384EC7] border-l-4 border-[#384EC7]"
                                : "text-[#6B7180] hover:bg-gray-50"
                            }
                        `
                        }
                    >
                        {item.icon}

                        {!collapsed && (
                            <span>{item.label}</span>
                        )}
                    </NavLink>
                ))}
            </nav>
        </div>
    </aside>
  );
};

export default Sidebar;