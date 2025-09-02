import { NavLink, Outlet } from "react-router";

function Header() {
    const links = [
        { name: "Acasa", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Contact", path: "/contact" },
    ];
    const menu = links.map((link, index) => <NavLink key={index} className={({isActive}) => { return isActive ? 'text-teal-400' : 'text-white' }} to={link.path}>{link.name} </NavLink>)
 
    return(
        <>
            <div className="relative">
                <div className="header flex flex-row justify-between bg-transparent fixed top-0 right-0 left-0 z-[5] w-[1280px] m-auto"> 
                    <img className='w-[140px] h-auto' src="/images/Therawell.png" alt="logo" />
                    <nav className="flex gap-[12px] items-center text-black">
                        {menu}
                    </nav>
                </div>
            </div>
            <Outlet />
        </>
    )
}

export default Header;