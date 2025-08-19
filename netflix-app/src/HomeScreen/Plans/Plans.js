// import React, { useState, useEffect } from 'react';
// import './Plans.css';
// import { db } from '../../firebase';
// import {
//   collection,
//   query,
//   where,
//   getDocs,
//   doc,
//   getDoc,
// } from 'firebase/firestore';

// function Plans() {
//   const [products, setProducts] = useState({});

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const q = query(collection(db, "products"), where("active", "==", true));
//       const querySnapshot = await getDocs(q);

//       const products = {};

//       for (const productDoc of querySnapshot.docs) {
//         products[productDoc.id] = productDoc.data();

//         const pricesSnap = await getDocs(collection(productDoc.ref, "prices"));
//         pricesSnap.docs.forEach(price => {
//           products[productDoc.id].prices = {
//             priceId: price.id,
//             priceData: price.data()
//           };
//         });
//       }

//       setProducts(products);
//     };

//     fetchProducts();
//   }, []);

//   return (
//     <div className='plans'>
//       <h1 className='plans__title'>Choose the plan that's right for you</h1>
//       <div className='plans__container'>
//         {Object.entries(products).map(([productId, productData], index) => (
//           <div 
//             key={productId} 
//             className={`plan ${index === 1 ? 'plan--highlighted' : ''}`}
//           >
//             {index === 1 && (
//               <div className="plan__recommended">Most Popular</div>
//             )}
//             <div className='plan__info'>
//               <h3 className='plan__name'>{productData.name}</h3>
//               <h4 className='plan__price'>
//                 ${productData.prices?.priceData?.unit_amount / 100}
//                 <span>/month</span>
//               </h4>
//               <p className='plan__description'>{productData.description}</p>
//               <ul className='plan__features'>
//                 {productData.features?.map((feature, i) => (
//                   <li key={i} className='plan__feature'>
//                     <svg viewBox="0 0 24 24" className='plan__feature-icon'>
//                       <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
//                     </svg>
//                     {feature}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             <button className='plan__button'>
//               Subscribe
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Plans;