import LogoImg from "@/assets/logo.png"
import Link from "next/link"
import Image from "next/image"
import MainHeaderBackgroud from "./main-header-background"
import classes from "./main-header.module.css"
import NavLink from "./nav-link"
export default function MainHeader(){
    return (
        <>
    <MainHeaderBackgroud/>
        <header className={classes.header}>
    <Link href="/" className={classes.logo}>
        <Image src={LogoImg} alt={"Next level food"} priority/>
        Next Level Food
    </Link>
    <nav className={classes.nav}>
    <ul>
    <li>
    <NavLink href={"/meals"}>Browse Meals</NavLink>
    </li>
     <li>
     <NavLink href={"/community"}>Foodies Community</NavLink>
    </li>
    </ul>
    </nav>
    </header>
    </>
    );
}