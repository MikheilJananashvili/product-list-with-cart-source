import { useState } from 'react'
import './App.css'
import HomePage from './components/HomePage.js'
import { type Product } from '../data.js'
import { OrderConfirm } from './components/OrderConfirm.js'


type CartItem = {
  product: Product
  quantity: number
}

const App = () => {

  const [confirm, setConfirm] = useState<boolean>(false)

  const [active, setActive] = useState<Record<string, boolean>>({})


  const toggleBtn = (product: Product) => {
    setActive(prev => ({
      ...prev,
      [product.name]: true // only this product becomes active
    }))
  }

  const startNewOrder = () => {
    setConfirm(false)
    setCart({})
    setActive({})
  }

  const togglePage = () => {
    setConfirm(true)
  }

  const [cart, setCart] = useState<Record<string, CartItem>>({})

  const increment = (product: Product) => {
    setCart(prev => ({
      ...prev,
      [product.name]: {
        product,
        quantity: (prev[product.name]?.quantity || 0) + 1
      }
    }))
  }

  const decrement = (product: Product) => {
    setCart(prev => {
      const item = prev[product.name]
      if (!item) return prev

      if (item.quantity <= 1) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { [product.name]: _, ...rest } = prev
        return rest
      }

      return {
        ...prev,
        [product.name]: {
          ...item,
          quantity: item.quantity - 1
        }
      }
    })
  }

  const totalQuantity = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  const totalPrice = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  )

  const removeFromCart = (product: Product) => {
    setCart(prev => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [product.name]: _, ...rest } = prev
      return rest
    })
  }


  return (
    <div className='app'>
      <HomePage
        increment={increment}
        decrement={decrement}
        totalQuantity={totalQuantity}
        cart={cart}
        remove={removeFromCart}
        togglePage={togglePage}
        totalPrice={totalPrice}
        toggleBtn={toggleBtn}
        active={active}
      />

      {confirm &&

        <div className="modal-overlay">
          <OrderConfirm
            cart={cart}
            startNewOrder={startNewOrder}
            totalPrice={totalPrice}
          />
        </div>

      }


    </div>
  )
}

export default App
