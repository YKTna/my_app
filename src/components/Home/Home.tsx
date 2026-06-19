import { useEffect } from 'react';
import classes from './Home.module.css'
import { useAppDispatch } from "../../hooks/redux.hooks"
import { useSelector } from 'react-redux';
import { fetchProducts } from "../../store/products.tsx"
import type { RootState } from '../../store/store.tsx'; 

export default function Home() {

  return (
    <>
      <h1>lksdbnmsklfbflkb</h1>
      <p className={classes.color}>vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv</p>
      <ul>
        <li>1111111111</li>
        <li>2222222222</li>
        <li>3333333333</li>
      </ul>
    </>
  )
}