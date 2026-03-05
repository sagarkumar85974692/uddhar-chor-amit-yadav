import mco from "../src/images/mc-one.jpeg"
import mct from "../src/images/mc-two.jpeg"
import mcth from "../src/images/mc-three.jpeg"
const ImageSlider = () => {

  return <>
  
<div className=" rounded-3xl flex flex-wrap justify-center items-center gap-5 p-4 w-full">
  
  <div className="w-[200px] h-[200px] flex justify-center items-center">
    <img src={mco} className="rounded-3xl w-full h-full object-cover" />
  </div>

  <div className="w-[200px] h-[200px] flex justify-center items-center">
    <img src={mct} className="rounded-3xl w-full h-full object-cover" />
  </div>

  <div className="w-[200px] h-[200px] flex justify-center items-center">
    <img src={mcth} className="rounded-3xl w-full h-full object-cover" />
  </div>

</div>
  </>
}

export default ImageSlider;