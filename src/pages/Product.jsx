import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useParams } from 'react-router-dom'
import Breadcums from '../component/Breadcums/Breadcums';
import ProductDisplay from '../component/ProductDisplay/ProductDisplay';
import Description from '../component/Description/Description';
import RelatedProducts from '../component/RelatedProducts/RelatedProducts';

export default function Product() {
  const {all_product} = useContext(ShopContext) 
  const {productId} = useParams();
  const product = all_product.find((e)=>e.id===Number(productId))
  return (
    <div className='products'>
        <Breadcums product={product} />
        <ProductDisplay product={product} />
        <Description />
        <RelatedProducts />
    </div>
  )
}
