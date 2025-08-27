import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import './Footer.css'

function Footer()
{
  return(
    <div className='footer'>
      <p> Made with <FontAwesomeIcon icon={faHeart} style={{ color: "#fffafaff" }} /></p>
    </div>
  )
}

export default Footer;