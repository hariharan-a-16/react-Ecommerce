import Carousel from "../components/Carousel/Carousel";
import ProductCard from "../components/ProductCard/ProductCard.jsx";

const fake_products = [
    {
        id: '1',
        title: "YAhoo",
        img_src:"Egg Pakora.jpeg",
    },

    {
        id: '2',
        title: "YAhoo",
        img_src: "Kerala Parippu Vada To Munch With Your Cup Of Tea.jpeg",
    },

    {
        id: '3',
        title: "YAhoo",
        img_src: "Egg Pakora.jpeg",
    }
]


const Home = () => {
    return (
        <>
            <Carousel />
            <section className="row row-cols-1 row-cols-md-2 g-4 my-3">
                {
                    fake_products.map((prod) => {
                        return <ProductCard key={prod.id} product={prod}/>
                    })
                }
            </section>
        </>

    );
};


export default Home;