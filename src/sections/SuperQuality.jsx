import { shoe8 } from "../assets/images";
import Button from "../components/Button";

const SuperQuality = () => {
  return (
    <section
      id="about-us"
      className="flex justify-between items-center max-lg:flex-col w-full max-container"
    >
      <div className="flex flex-1 flex-col">
        <h2 className="font-palanquin text-4xl capitalize font-bold lg:max-w-lg">
          Te Ofrecemos
          <span> Zapatos de</span>
          <span className="text-coral-red"> Alta</span>
          <span className="text-coral-red"> Calidad</span>
        </h2>
        <p className="mt-4 lg:max-w-lg info-text ">
          Garantizando comodidad y estilo de primera calidad, nuestro calzado meticulosamente elaborado está diseñado para elevar tu experiencia, proporcionándote una calidad inigualable, innovación y un toque de elegancia.
        </p>
        <p className="mt-6 lg:max-w-lg info-text">
         Nuestra dedicación al detalle y a la excelencia garantiza tu satisfacción.
        </p>
        <div className="mt-11">
          <Button label="Ver Detalles" />
        </div>
      </div>
      <div className="flex-1 flex justify-center items-center">
        <img 
        src={shoe8} 
        alt="shoe8"
        width={570}
        height={522}
        className="object-contain"
        
        />
      </div>
    </section>
  );
};
export default SuperQuality;
