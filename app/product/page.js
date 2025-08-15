export default async function ProductPage() {
  const res = await fetch(`https://fakestoreapi.com/products`,{next:{revalidate:0}})
  const product = await res.json();
  console.log({product})

  return (
    <div className="p-6">
     {product.map((i)=><h1>{i.title}</h1>)}
    </div>
  );
}
