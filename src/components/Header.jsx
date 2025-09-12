import { NavLink, Outlet } from "react-router";

function Header() {
    const links = [
        { name: "Acasa", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Wards", path: "/wards" },
        { name: "Contact", path: "/contact" },
    ];
    const menu = links.map((link, index) => 
        <NavLink key={index} className={({isActive}) => `px-[10px] py-[20px] font-light ${isActive ? 'text-teal-400' : 'text-black'}`} to={link.path}>
            {link.name}
        </NavLink>)
 
    return(
        <>
            <div className="relative">
                <div className="header grid justify-between bg-transparent fixed top-0 right-0 left-0 z-[5] py-[20px] px-[0px] grid-cols-[250px_auto_250px] items-center"> 
                    <div className="bg-[#ffffff] py-[20px] px-[45px] rounded-tr-[40px] rounded-br-[40px]">
                        <img className='w-[140px] h-auto' src="/images/logo-therawelll-Photoroom.png" alt="logo" />
                    </div>
                    <nav className="flex gap-[12px] items-center text-black">
                        {menu}
                    </nav>
                    <div>
                        <p>+1 555 123 4567</p>
                    </div>
                </div>
            </div>
            <Outlet />
        </>
    )
}

export default Header;