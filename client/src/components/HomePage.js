import React from "react";
import { Button } from "primereact/button";
import { Image } from "primereact/image";
import { Card } from "primereact/card";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate()


    return (
        <div dir="rtl" className="p-0 m-0 font-sans">
            <div >
                <img src="/image/gif-tea-glasses-finnal-finnal.gif"></img>
                <img src="/image/סתיו.jpg"></img>
            </div>

            <h1 className="text-5xl font-bold mb-4">תה צמחים טהור</h1>
            <p className="text-xl mb-4">הבריאות מתחילה בטבע</p>
            <Button label="לרכישה עכשיו" className="p-button-rounded p-button-warning p-button-lg" 
            onClick={()=>navigate("/all-products")}/>

            <div className="p-6 grid md:grid-cols-3 sm:grid-cols-1 gap-6" style={{  justifyContent: "center"}}>
                {[
                    {
                        title: "תה וחליטות",
                        image: "image/Layer-79.png",
                        desc: "מרעננת ומרגיעה",
                    },
                    {
                        title: "מוצרים משלימים",
                        image: "image/Layer-80.png",
                        desc: "מושלמת לפני השינה",
                    },
                    {
                        title: "מארזי מתנה",
                        image: "image/Layer-78.png",
                        desc: "בוסט טבעי לאנרגיה",
                    },
                ].map((product, i) => (
                    <Card key={i} title={product.title} className="shadow-3 text-center">
                        <Image src={product.image} alt={product.title} width="100%" className="mb-3" />
                        <p className="text-lg">{product.desc}</p>
                        <Button label="לפרטים" icon="pi pi-info-circle" className="mt-2" />
                    </Card>
                ))}
            </div>

            <div className="bg-gray-100 text-center p-8">
                <h2 className="text-3xl mb-2">תה אמיתי. איכות אמיתית.</h2>
                <p className="text-lg text-gray-700">
                    כל חליטה שלנו מכילה רכיבים טבעיים בלבד – ללא תוספים, חומרים משמרים או כימיקלים.
                </p>
            </div>
        </div>
    );
};

export default HomePage;
