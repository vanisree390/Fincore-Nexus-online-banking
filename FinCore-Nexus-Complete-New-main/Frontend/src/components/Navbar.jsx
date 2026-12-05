
import { Menu, Search, Bell, Mail } from "lucide-react";
import "./Navbar.css";

function Navbar({ onMenuClick }) {
    return (
        <header className="top-navbar">

            {/* Mobile Menu */}
            <button
                type="button"
                className="mobile-menu"
                onClick={onMenuClick}
            >
                <Menu size={21} />
            </button>

            {/* Search */}
            <div className="navbar-search">
                <Search size={15} />

                <input
                    type="text"
                    placeholder="Search customers, accounts, loans..."
                />
            </div>

            {/* Right Section */}
            <div className="navbar-right">

                {/* Mail */}
                <button
                    type="button"
                    className="navbar-icon-btn"
                >
                    <Mail size={18} />
                </button>

                {/* Notifications */}
                <button
                    type="button"
                    className="navbar-icon-btn"
                >
                    <Bell size={18} />

                    <span className="badge-dot"></span>
                </button>

                {/* Profile */}
                <div className="navbar-profile">

                    <div className="navbar-avatar">
                        AD
                    </div>

                    <div className="navbar-profile-info">

                        <strong>
                            Admin
                        </strong>

                        <span>
                            Bank Teller
                        </span>

                    </div>

                </div>

            </div>

        </header>
    );
}

export default Navbar;
