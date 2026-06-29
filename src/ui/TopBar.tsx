import { NavLink } from 'react-router'
import './TopBar.css'

export default function TopBar() {
    return (
        <header id="header">
            <p>Dashboard</p>
            <NavLink id="header-btn-users" to="/users">Users</NavLink>
            <NavLink id="header-btn-info"  to="/info">Information</NavLink>
            <NavLink id="header-btn-product"  to="/product">Product</NavLink>
        </header>
    )
}
