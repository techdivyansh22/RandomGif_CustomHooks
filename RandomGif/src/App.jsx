import Random from "./components/Random";
import Tag from "./components/Tag";
export default function App() {
  return (
  <div className="w-full  flex flex-col items-center background ">
    <h1 className="w-11/12 bg-white rounded-lg text-center mt-[40px] px-10 py-2 text-3xl font-bold">RANDOM GIFS</h1>
    <div className="flex flex-col w-full items-center gap-y-10 mt-[30px]">
      <Random/>
      <Tag/>
    </div>
  </div>
  );
}
