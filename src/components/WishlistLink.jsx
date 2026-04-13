import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'

export default function WishlistLink({ wishlistCount }) {
  return (
    <Link to="/wishlist" className="nav-link heart-link position-relative">
      <FontAwesomeIcon icon={faHeart} className="heart-icon" />
      <span>Wishlist</span>

      {wishlistCount > 0 && (
        <span className="wishlist-badge">{wishlistCount}</span>
      )}
    </Link>
  )
}