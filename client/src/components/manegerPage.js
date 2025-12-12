import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { DataView } from 'primereact/dataview';
import { Dropdown } from 'primereact/dropdown';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import { useGetProductsQuery, useDeleteProductMutation, useCreateProductMutation, useUpdateProductMutation } from "../features/products/productApiSlice"
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { useRef } from 'react';
import { Toast } from 'primereact/toast';
import { useMountEffect } from 'primereact/hooks';
import { Messages } from 'primereact/messages';

export default function ManegerPage() {
    const toast = useRef(null);
    const msgs = useRef(null);

    const [products, setProducts] = useState([]);
    const [sortKey, setSortKey] = useState('');
    const [sortOrder, setSortOrder] = useState(0);
    const [sortField, setSortField] = useState('');
    const { data: allProducts = [] } = useGetProductsQuery()
    const [visible, setVisible] = useState(false);
    const [visiblePut, setVisiblePut] = useState(false);
    const sortOptions = [
        { label: 'מיין מהמחיר הגבוה לנמוך', value: '!price' },
        { label: 'מיין מהמחיר הנמוך לגבוה', value: 'price' }
    ];

    const showSuccess = () => {
        toast.current.show({ severity: 'success', summary: '', detail: 'המוצר נוסף בהצלחה!', life: 3000 });
    }
    const [deleteProduct] = useDeleteProductMutation()
    const [createProduct, { isError, error }] = useCreateProductMutation()
    const [updateProduct] = useUpdateProductMutation()

    const [newProduct, setNewProduct] = useState({
        name: "",
        price: 0,
        image: ""
    })
    const hundleDelete = (_id) => {
        deleteProduct(_id)
    }

    const hundleChange = (e) => {
        const { name, value } = e.target
        setNewProduct({
            ...newProduct,
            [name]: value
        })
    }
    useEffect(() => {
        setProducts(allProducts)
    }, []);

    useMountEffect(() => {
        if (isError && msgs.current) {


            msgs.current.clear();
            msgs.current.show([
                { sticky: true, severity: 'error', summary: 'Error', detail: error.message, closable: false }
            ])
        }
    })

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };

    const onSortChange = (event) => {
        const value = event.value;

        if (value.indexOf('!') === 0) {
            setSortOrder(-1);
            setSortField(value.substring(1, value.length));
            setSortKey(value);
        } else {
            setSortOrder(1);
            setSortField(value);
            setSortKey(value);
        }
    };

    const hundlAddeSubmit = (e) => {
        e.preventDefault()
        createProduct(newProduct)
    }

    const hundlePutSubmit = (e) => {
        e.preventDefault()
        updateProduct(newProduct)
    }
    const header = () => {
        return <Dropdown options={sortOptions} value={sortKey} optionLabel="label"
            placeholder="מיין לפי מחיר" onChange={onSortChange} className="w-full sm:w-14rem" />;
    };

    const itemTemplate = (product, index) => {
        return (
            <div className="col-12" key={product._id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`image/${product.image}`} alt={product.name} />
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{product.name}</div>
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">{product.category}</span>
                                </span>
                                <Tag value={product.inventoryStatus} severity={getSeverity(product)}></Tag>
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold">₪{product.price}</span>
                            <Button label="מחק" icon="pi pi-trash" severity="help"
                                onClick={() => hundleDelete(product._id)} />
                            <Button label="הסר מהמלאי" icon="pi pi-times" severity="danger" />
                            <Button label="Login" icon="pi pi-user" onClick={() => setVisiblePut(true)} />
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const listTemplate = (items) => {
        if (!items || items.length === 0) return null;

        let list = items.map((product, index) => {
            return itemTemplate(product, index);
        });
        return <div className="grid grid-nogutter">{list}</div>;
    };

    return (
        <div className="card">
            <Messages ref={msgs} />
            <Toast ref={toast} />
            <div className="card flex justify-content-center">
                <Button label="Add" icon="pi pi-plus" onClick={() => setVisible(true)} />
                <Dialog
                    visible={visible}
                    modal
                    onHide={() => { if (!visible) return; setVisible(false); }}
                    content={({ hide }) => (
                        <form className="flex flex-column px-8 py-5 gap-4" style={{
                            borderRadius: '12px',
                            backgroundImage: 'radial-gradient(circle at left top, var(--primary-400)'
                        }}
                            onSubmit={(e) => {
                                hundlAddeSubmit(e)
                                //    {!isError&& showSuccess()}
                                hide(e)
                            }}>
                            <div className="inline-flex flex-column gap-2">
                                <label htmlFor="username" className="text-primary-50 font-semibold">
                                    שם המוצר
                                </label>
                                <InputText id="name" label="name" className="bg-white-alpha-20 border-none p-3 text-primary-50" required
                                    name='name' onChange={(e) => hundleChange(e)}></InputText>
                            </div>
                            <div className="inline-flex flex-column gap-2">
                                <label htmlFor="username" className="text-primary-50 font-semibold">
                                    מחיר
                                </label>
                                <InputText id="price" label="price" className="bg-white-alpha-20 border-none p-3 text-primary-50" required
                                    name='price' onChange={(e) => hundleChange(e)}></InputText>
                            </div>
                            <div className="inline-flex flex-column gap-2">
                                <label htmlFor="username" className="text-primary-50 font-semibold">
                                    תמונה
                                </label>
                                <InputText id="img" label="img" className="bg-white-alpha-20 border-none p-3 text-primary-50" required
                                    name='image' onChange={(e) => hundleChange(e)}></InputText>
                            </div>

                            <div className="flex align-items-center gap-2">
                                <Button label="הוסף מוצר" text type='submit'
                                    className="p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>
                                <div>
                                    <Button icon="pi pi-arrow-right" onClick={(e) => hide(e)} text className="p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>
                                </div>
                            </div>
                        </form>
                    )}
                >
                </Dialog>
            </div>
            <div className="card flex justify-content-center">
                <Dialog
                    visible={visiblePut}
                    modal
                    onHide={() => { if (!visiblePut) return; setVisiblePut(false); }}
                    content={({ hide }) => (
                        <form className="flex flex-column px-8 py-5 gap-4" style={{
                            borderRadius: '12px',
                            backgroundImage: 'radial-gradient(circle at left top, var(--primary-400)'
                        }}
                            onSubmit={(e) => {
                                hundlePutSubmit(e)
                                //    {!isError&& showSuccess()}
                                hide(e)
                            }}>
                            <div className="flex flex-column px-8 py-5 gap-4" style={{ borderRadius: '12px', backgroundImage: 'radial-gradient(circle at left top, var(--primary-400), var(--primary-700))' }}>

                                <div className="inline-flex flex-column gap-2">
                                    <label htmlFor="username" className="text-primary-50 font-semibold">
                                        שם המוצר
                                    </label>
                                    <InputText id="name" label="name" className="bg-white-alpha-20 border-none p-3 text-primary-50" required
                                        name='name' onChange={(e) => hundleChange(e)}></InputText>
                                </div>
                                <div className="inline-flex flex-column gap-2">
                                    <label htmlFor="username" className="text-primary-50 font-semibold">
                                        מחיר
                                    </label>
                                    <InputText id="price" label="price" className="bg-white-alpha-20 border-none p-3 text-primary-50" required
                                        name='price' onChange={(e) => hundleChange(e)}></InputText>
                                </div>
                                <div className="inline-flex flex-column gap-2">
                                    <label htmlFor="username" className="text-primary-50 font-semibold">
                                        תמונה
                                    </label>
                                    <InputText id="img" label="img" className="bg-white-alpha-20 border-none p-3 text-primary-50" ></InputText>
                                </div>
                                <div className="flex align-items-center gap-2">
                                    <Button label="שמור ועדכן" text type='submit'
                                        className="p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>
                                    <div>
                                        <Button icon="pi pi-arrow-right" onClick={(e) => hide(e)} text className="p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    )}
                ></Dialog>
            </div>
            <DataView value={allProducts} listTemplate={listTemplate} header={header()}
                sortField={sortField} sortOrder={sortOrder} />
        </div>
    )
}
