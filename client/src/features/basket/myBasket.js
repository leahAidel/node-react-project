import { useState, useEffect } from 'react';
import { OrderList } from 'primereact/orderlist';
import { useGetAllProductsQuery, useQuantityMinusMutation, useQuantityPlusMutation } from "./basketApiSlice"
import React from 'react';
import { Button } from 'primereact/button';

export default function Mybasket() {
    const [products, setProducts] = useState([]);
    const { data: getAllProducts = [] } = useGetAllProductsQuery()
    const [quantityMinus] = useQuantityMinusMutation()
    const [quantityPlus] = useQuantityPlusMutation()

    useEffect(() => {
        setProducts(getAllProducts)
    }, [getAllProducts]);

    const hundlePlus = (_id)=>{
        quantityPlus(_id)
    }
    const hundleMinus = (_id)=>{
        console.log(_id,"dfghjk");
        
        quantityMinus(_id)
    }
    const itemTemplate = (item) => {
        if (!item?.productId) {
            return <div></div>;
        }

        return (
            <div className="flex flex-wrap p-3 align-items-center gap-3 border-round" style={{ backgroundColor: '#f0f0f0', minHeight: '80px' }}>

                {/* <img className="w-4rem shadow-2 flex-shrink-0 border-round"
                    src={`https://primefaces.org/cdn/primereact/images/product/${item.image}`} alt={item.name} /> */}
                <div className="flex-1 flex flex-column gap-2 xl:mr-8">
                    <span className="font-bold">{item.productId.name}</span>
                    <div className="flex align-items-center gap-2">
                        <i className="pi pi-tag text-sm"></i>
                        {/* <span>{item.category}</span> */}
                    </div>
                </div>
                <span className="font-bold text-900">₪{item.productId.price}</span>

                <div className="flex flex-wrap justify-content-center gap-3">
                    <Button icon="pi pi-plus" rounded text aria-label="Filter" onClick={()=>hundlePlus(item.productId._id)}/>
                    <span>{item.quantity}</span>
                    <Button icon="pi pi-minus" rounded text aria-label="Filter" onClick={()=>hundleMinus(item.productId._id)}/>
                </div>
            </div>
        );
    };

    return (
        <div className="card xl:flex xl:justify-content-center">
            <OrderList dataKey="id" value={products}
                onChange={(e) => setProducts(e.value)} itemTemplate={itemTemplate}>
            </OrderList>

        </div>
    )
}
