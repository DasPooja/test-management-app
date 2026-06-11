import { HiOutlineBell } from "react-icons/hi2";
import { IoMdArrowDropdown } from "react-icons/io";

const Header = () => {
  return (
    <header className="w-full h-[80px] bg-white border-b border-b-gray-300 flex items-center justify-end px-6!">
        <div className="flex items-center gap-4">

            <div
                className="
                    h-11 w-11 rounded-full
                    border-gray-300 border
                    flex items-center justify-center
                "
            >
                <HiOutlineBell size={25} />
            </div>

            <div className="flex items-center gap-3 cursor-pointer">
                <img
                    src="https://i.pravatar.cc/40"
                    alt="user"
                    className="w-11 h-11 rounded-full border border-[#4F6EF7]"
                />

                <div>
                    <div className="flex items-center gap-2">
                        <p className="text-xl font-semibold text-gray-700">
                            Alex Wando
                        </p>
                        <IoMdArrowDropdown size={20} />
                    </div>
                     <p className="text-xs text-gray-700">
                        Admin
                    </p>
                </div>
            </div>
        </div>
    </header>
  );
};

export default Header;