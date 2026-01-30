import { Card } from './Card.tsx'
import products, { type Product } from '../../data.ts'
import './HomePage.css'
import { Cart } from './Cart.tsx'


type CartItem = {
    product: Product
    quantity: number
}

type HomePageProps = {
    increment: (product: Product) => void
    decrement: (product: Product) => void
    totalQuantity: number
    cart: Record<string, CartItem>
    remove: (product: Product) => void
    togglePage: () => void
    totalPrice: number
    toggleBtn: (product: Product) => void
    active: Record<string, boolean>
}


const HomePage = ({ increment, decrement, totalQuantity, cart, remove, togglePage, totalPrice, toggleBtn, active }: HomePageProps) => {



    return (
        <div className="page">
            <div className="products">
                <h1>Desserts</h1>
                <div className="grid">
                    {products.map(product => {

                        const quantity = cart[product.name]?.quantity || 0
                        return (
                            < Card
                                key={product.name}
                                data={product}
                                quantity={quantity}
                                increment={() => increment(product)}
                                decrement={() => decrement(product)}
                                toggleBtn={toggleBtn}
                                active={active}
                            />
                        )
                    })}
                </div>
            </div>

            <div className="cart-container">
                <Cart
                    totalQuantity={totalQuantity}
                    cart={cart}
                    remove={remove}
                    togglePage={togglePage}
                    totalPrice={totalPrice}
                />
            </div>
        </div>
    )
}

export default HomePage
