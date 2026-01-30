import type { Product } from '../../data'
import './Card.css'
import cartIcon from '../assets/images/icon-add-to-cart.svg'
import decrementIcon from '../assets/images/icon-decrement-quantity.svg'
import incrementIcon from '../assets/images/icon-increment-quantity.svg'

type CardProps = {
    data: Product,
    quantity: number,
    increment: () => void,
    decrement: () => void
    toggleBtn: (product: Product) => void
    active: Record<string, boolean>
}

export const Card = ({ data, quantity, increment, decrement, toggleBtn, active }: CardProps) => {







    return (
        <div className="card" key={data.name}>
            <div className="img-container">
                <img src={data.image.desktop} className='image' />
                {active[data.name] ?
                    <div className='quantity'>
                        <button className='decrement' onClick={decrement}><img src={decrementIcon} /></button>
                        <p>{quantity}</p>
                        <button className='increment' onClick={increment}><img src={incrementIcon} /></button>
                    </div>
                    :
                    <button className="add" onClick={() => toggleBtn(data)}><img src={cartIcon} />Add to cart</button>
                }
            </div>

            <div className="info">
                <p className="category">{data.category}</p>
                <p className="name">{data.name}</p>
                <p className="card-price">${data.price}</p>
            </div>
        </div>
    )
}
