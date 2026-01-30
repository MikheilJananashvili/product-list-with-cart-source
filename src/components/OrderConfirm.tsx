import orderConfirmedIcon from '../assets/images/icon-order-confirmed.svg'
import { type Product } from '../../data'
import './OrderConfirm.css'

type CartItem = {
    product: Product
    quantity: number
}

type OrderConfirmProps = {
    cart: Record<string, CartItem>
    startNewOrder: () => void
    totalPrice: number
}

export const OrderConfirm = ({ cart, startNewOrder, totalPrice }: OrderConfirmProps) => {

    const cartItems = Object.values(cart)

    return (
        <div className='modal-overlay'>
            <div className='container'>
                <img src={orderConfirmedIcon} />
                <h1 className='order-title'>Order Confirmed</h1>
                <p className='mini-text'>We hope you enjoy your food!</p>

                <div className='productContainer'>
                    {cartItems.map(({ product, quantity }) => (
                        <div className="cartConfirm" key={product.name}>
                            <div className="left">
                                <img src={product.image.thumbnail} className='thumbnail' />
                                <div>
                                    <p className="product-name">{product.name}</p>
                                    <div className="bottom-section">
                                        <p className="count">{quantity}x</p>
                                        <p className="confirm-total">@ ${product.price}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="right">
                                ${quantity * product.price}
                            </div>
                        </div >
                    ))}


                    <div className='total-price'>
                        <span>Order Total</span>
                        <p className='total-price-number'>${totalPrice}</p>
                    </div>
                </div>

                <button className='confirm' onClick={startNewOrder}>Start New Order</button>



            </div>
        </div>
    )
}
