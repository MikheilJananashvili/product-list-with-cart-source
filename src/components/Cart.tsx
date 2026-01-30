import emptyCart from '../assets/images/illustration-empty-cart.svg'
import removeIcon from '../assets/images/icon-remove-item.svg'
import carbonNeutralIcon from '../assets/images/icon-carbon-neutral.svg'
import './Cart.css'
import { type Product } from '../../data'

type CartItem = {
    product: Product
    quantity: number
}

type CartProps = {
    totalQuantity: number
    cart: Record<string, CartItem>
    remove: (product: Product) => void
    togglePage: () => void
    totalPrice: number
}

export const Cart = ({ totalQuantity, cart, remove, togglePage, totalPrice }: CartProps) => {
    const isEmpty = totalQuantity === 0
    const safeCart = cart ?? {}


    return (
        <div className="cart">
            {isEmpty ? (
                <div>
                    <div className="cart-title">Your Cart (0)</div>
                    <div className="center">
                        <img src={emptyCart} className="emptyCart-image" />
                        <p className="emptyCart-p">
                            Your added items will appear here
                        </p>
                    </div>
                </div>
            ) : (
                <div className="cartProducts">
                    <div className="cart-title">
                        Your Cart ({totalQuantity})
                    </div>

                    {Object.values(safeCart).map(({ product, quantity }) => (
                        <div className="cartItem" key={product.name}>
                            <div>
                                <p className="product-name">{product.name}</p>
                                <div className="bottom-section">
                                    <p className="count">{quantity}x</p>
                                    <p className="price">@${product.price}</p>
                                    <p className="total">${quantity * product.price}</p>
                                </div>
                            </div>
                            <div className="right" onClick={() => remove(product)}>
                                <img src={removeIcon} className="removeIcon" />
                            </div>
                        </div>
                    ))}

                    <div className="totalOrder">
                        <p>Order Total</p>
                        <p className="totalPrice">${totalPrice}</p>
                    </div>

                    <div className="carbonNeutral">
                        <img src={carbonNeutralIcon} />
                        <span>
                            This is a <strong>carbon-neutral</strong> delivery
                        </span>
                    </div>

                    <button className="confirm" onClick={togglePage}>Confirm Order</button>
                </div>
            )}
        </div>
    )
}
