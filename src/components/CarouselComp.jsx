import basket from '../assets/basket.png'
import futsal from '../assets/futsal.png'
import badmin from '../assets/badmin.png'

export default function CarouselComp() {
    return (
        <div className="w-full flex justify-center mt-6 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-40 w-full max-w-6xl" >
                
                <div className="h-[500px] w-[40rem] overflow-hidden rounded-2xl shadow-lg">
                    <img
                        src= {basket}
                        alt="Main"
                        className="w-full h-full object-cover"/>
                </div>

                <div className="grid grid-rows-2 gap-4 w-[400px] h-[500px]">
                    <div className="overflow-hidden rounded-2xl shadow-lg">
                        <img
                            src={futsal}
                            alt="Top"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="overflow-hidden rounded-2xl shadow-lg">
                        <img
                            src={badmin}
                            alt="Bottom"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}