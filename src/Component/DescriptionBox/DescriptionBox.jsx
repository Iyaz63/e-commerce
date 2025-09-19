import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>
            An E-commerce Website is an oline platform that facilitate
            buying ans seeling of products or services over the internet
            serves as a virtual marketplace where businesses and individuals
            showcase their products, interact with customers, and conduct
            transaction without the need for physical presence. E-commerce
            websites have gained immense popularity due to their convenience
            accessibility, and the gobal reach they offer.
        </p>
        <p>
            E-commerce websites typically display products or services along with detailed description, images,
            prices and any available variations(eg.sizes, colors). each product has its own dedicated page with relevant information
        </p>
      </div>
    </div>
  )
}

export default DescriptionBox
