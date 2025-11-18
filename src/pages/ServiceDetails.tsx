
import ProductCard from '../components/ProductCard'
import { useParams } from 'react-router-dom';
import { Products } from '../data/ProductData';

const ServiceDetails = () => {
    const {slug}=useParams<{slug:string}>();
  return (
    <>
    {Products
    .filter((p)=>p.name==slug)
    .map((p)=>(
        <ProductCard key={p.id} item={p} />
    ))}
    </>
  )
}

export default ServiceDetails