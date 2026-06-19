import { useEffect } from 'react';
import classes from './Products.module.css'
import { useAppDispatch } from "../../hooks/redux.hooks"
import { useSelector } from 'react-redux';
import { fetchProducts } from "../../store/products.tsx"
import type { RootState } from '../../store/store.tsx'; 

export default function Products() {
  const {status, error, items } = useSelector((state: RootState) => state.products);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProducts())
  }, []);

  return (
    <>
      <div>
        <h1>Товары</h1>
        {status === 'loading' && <h2>Идет загрузка</h2>}
        {error && <h2>Error: {error}</h2>}
        <div className={classes.cards}>
          {items.map(product => (
            <>
              <div className={classes.card} key={product.id}>
                <img src={product.image} />
                <h3>{product.name}</h3>
                <p className={classes.text}>{product.description}</p>
                <p>Цена: {product.price} руб.</p>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  )
}