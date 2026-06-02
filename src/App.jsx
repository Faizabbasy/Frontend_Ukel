import CarouselComp from './components/CarouselComp';
import Rules from './components/Rules';
import DeskComp from './components/DeskComp';
import FooterComp from './components/FooterComp';

export default function App() {
    return (
        <>
        <div className='py-12'></div>
            <CarouselComp />
            <DeskComp />
            <Rules />
            <FooterComp />
        </>
    );
}