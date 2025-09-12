import Card from '../components/Card'

function Wards() {
    const wards = [
        {
            id: 101,
            name: "Ward 101",
            totalBeds: 2,
            freeBeds: 1,
            occupiedBeds: 1
        },
        {
            id: 102,
            name: "Ward 102",
            totalBeds: 2,
            freeBeds: 0,
            occupiedBeds: 2
        },
        {
            id: 103,
            name: "Ward 103",
            totalBeds: 2,
            freeBeds: 1,
            occupiedBeds: 1
        },
        {
            id: 104,
            name: "Ward 104",
            totalBeds: 2,
            freeBeds: 1,
            occupiedBeds: 1
        },
        {
            id: 105,
            name: "Ward 105",
            totalBeds: 2,
            freeBeds: 1,
            occupiedBeds: 1
        }
    ];

    return(
        <>
            <div className="grid grid-cols-2 gap-[30px] w-[1300px] m-auto">
                {wards.map(ward => (
                    <Card key={ward.id} id={ward.id} name={ward.name} freeBeds={ward.freeBeds} occupiedBeds={ward.occupiedBeds} />
                ))}
            </div>
        </>
    )
};

export default Wards;