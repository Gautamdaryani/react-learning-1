 export default function Header(){
  return(
      <header className="header">
        <img src="https://cdn.freebiesupply.com/logos/large/2x/react-1-logo-png-transparent.png" classname="nav-logo" style={{ height: '40px'}} alt="image" />
        <nav >
          <ul className="nav-list">
            <li className="nav-list-item">Pricing</li>
            <li className="nav-list-item">About</li>
            <li className="nav-list-item">Contact</li>
          </ul>
        </nav>
      </header>
  )
}