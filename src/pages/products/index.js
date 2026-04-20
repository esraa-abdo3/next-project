import Link from "next/link";
import { useState } from "react";

export default function Products({ products = [] }) {
  const [start, setStart] = useState(0);

  const pageSize = 4;

  const visibleProducts = products.slice(start, start + pageSize);

  const next = () => {
    if (start + pageSize < products.length) {
      setStart(start + pageSize);
    }
  };

  const prev = () => {
    if (start - pageSize >= 0) {
      setStart(start - pageSize);
    }
  };

const deleteProduct = async (id) => {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();
  console.log("deleted:", data);
};

  const canPrev = start > 0;
  const canNext = start + pageSize < products.length;

  return (
    <div className="container mt-5">
      <div style={{ display: "flex", justifyContent: "space-between" }}
        
        
      > 
        
        <h2 className="mb-4">Products</h2>
        <div className="d-flex justify-content-between align-items-center mb-4">

  <Link href="/products/Add" className="btn btn-success">
    + Add Product
  </Link>
</div>
      </div>
    


      <div className="d-flex align-items-center gap-3">

        {canPrev ? (
          <button className="btn btn-outline-dark" onClick={prev}>◀</button>
        ) : (
          <div style={{ width: "40px" }} />
        )}

        <div className="row w-100">
          {visibleProducts.map((product) => (
            <div className="col-md-3 mb-3" key={product.id}>
              <div className="card shadow-sm h-100" >

                <img
                  src={product.thumbnail}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />

                <div className="card-body">

                  <h6>{product.title}</h6>

                  <p className="mb-1">${product.price}</p>

                  <div className="text-warning mb-2">
                    {"⭐".repeat(Math.round(product.rating))}
                    <span className="text-dark ms-1">
                      ({product.rating})
                    </span>
                  </div>
                          <div style={{display:"flex" , justifyContent:"space-between"}}>
                              </div>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteProduct(product.id)}
                  >
                    🗑️ Delete
                  </button>

                          <button
                              
                    className="btn btn-sm btn-bg-success"
               
                          >
                              <Link href={`/products/${product.id}`}>
                                      see more
                              
                              </Link>
                
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>

        {canNext ? (
          <button className="btn btn-outline-dark" onClick={next}>▶</button>
        ) : (
          <div style={{ width: "40px" }} />
        )}
      </div>


    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  return {
    props: {
      products: data.products,
    },
  };
}