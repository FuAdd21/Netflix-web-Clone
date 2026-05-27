import {useEffect, useState} from "react";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from './Header.module.css'

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  // for blur

  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(()=> {
    const handleScroll = () => {
      if(window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])



  return (
    <header className={`${styles.header} ${isScrolled? styles.scrolled:""}`}>
      <div className={styles.container}>
        <img className={styles.logo} src={logo} alt="" />

        <nav className={styles.nav}>
          <Link className={styles.navLink} href="">Home</Link>
          <Link className={styles.navLink} href="">TV Shows</Link>
          <Link className={styles.navLink} href="">Movies</Link>
          <Link className={styles.navLink} href="">New & Popular</Link>
          <Link className={styles.navLink} href="">My List</Link>
          <Link className={styles.navLink} href="">Browse by Language</Link>
        </nav>

        <div className={styles.rightSection}>
          {/* search */}
          <div 
          
          className={styles.searchContainer}>
            <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={styles.searchButton}>
              <Search size={20} />
            </button>

            {isSearchOpen && (
              <input type="text" placeholder="movie title" className={styles.searchInput} />
            )}
            
          </div>
          <button className={styles.iconButton}>
            <Bell size={20} />
            <span className={styles.notificationBudge}>4</span>
          </button>
          {/* user profile */}
          <div 
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className={styles.profileContainer}>
            <button className={styles.profileButton}> 
              <div className={styles.profileAvatar}>
                <User size={20} />
              </div>
              <ChevronDown size={20} />
            </button>

            {isProfileOpen && (
              <div className={styles.profileMenu}>
                <Link className={styles.profileMenuItem}>Account</Link>
                <Link className={styles.profileMenuItem}>help center</Link>
                <hr  className={styles.profileMenuDivider}/>
                <Link className={styles.profileMenuItem}>Sign out</Link>
              </div>
            )}



          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
