import Slider from "../components/Slider";

function Home() {

    const slidesData = [
        {
            title: "Slider 1",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, consequuntur.",
            image: "/images/slider1.jpg",
            alt: "Slider1"
        },
        {
            title: "Slide 2",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio quidem ipsa voluptas!",
            image: "/images/slider2.jpg",
            alt: "Slider2"
        },
        {
            title: "Slide 3",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio quidem ipsa voluptas!",
            image: "/images/slider3.jpg",
            alt: "Slider3"
        } 
    ];

    return(
        <>
            <Slider slidesData={slidesData} />
        </>
    )
}

export default Home;