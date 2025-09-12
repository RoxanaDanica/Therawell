
export default function Card( { name, freeBeds, occupiedBeds, id } ) {
    
    return(
        <>
            <div key={id} className="flex flex-col p-[30px] relative text-gray-700 bg-gray-light after:absolute after:h-[50px] after:w-[2px] after:bg-teal-400 after:inset-0 after:top-1/2 after:left-[0] after:transform after:-translate-x-1/2 after:-translate-y-1/2">
                <p className="text-black">{freeBeds} / {occupiedBeds}</p>
                <h3 className="border-1 text-black">{name}</h3>
            </div>    
        </>
    )
} 