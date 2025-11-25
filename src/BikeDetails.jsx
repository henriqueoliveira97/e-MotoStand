import React from 'react';
import './BikeDetails.css';

function BikeDetails({ bike, onBack }) {
    return (
        <>
            <div className="navbar">
                <div className="tag">
                    <div className="luxury">
                        <img src="https://img.freepik.com/premium-vector/print-mn-letter-logo-design-your-name-brand_1002859-255.jpg" alt="" />
                        
                        <h3 style={{ color: 'white' }}>MotoNomad</h3>
                    </div>
                </div>
            </div>

           <div className="bike-details-container">
                <button onClick={onBack} className="button-back">Back to Products</button>
                <div className="bike-key-details">
                    <div className="bike-title-description">
                        <h1>{bike.name}</h1>
                        <p>{bike.description}</p>
                    </div>
                    <img src={bike.image} alt={bike.name} />
                    <h2>{bike.cost}</h2>
                </div>
                <div className="specs-header">
                    <ul className="specs-list">
                        {bike.specs.displacement ? (
                            // moto nova
                            <>
                            <li><strong>Displacement:</strong> {bike.specs.displacement}</li>
                            <li><strong>Engine Type:</strong> {bike.specs.engineType}</li>
                            <li><strong>Max Power:</strong> {bike.specs.maxPower}</li>
                            <li><strong>Max Torque:</strong> {bike.specs.maxTorque}</li>
                            <li><strong>Seat Height:</strong> {bike.specs.seatHeight}</li>
                            <li><strong>Curb Weight:</strong> {bike.specs.curbWeight}</li>
                            <li><strong>Fuel Capacity:</strong> {bike.specs.fuelCapacity}</li>
                            <li><strong>Front Brakes:</strong> {bike.specs.brakes?.front}</li>
                            <li><strong>Rear Brakes:</strong> {bike.specs.brakes?.rear}</li>
                            <li><strong>Front Suspension:</strong> {bike.specs.suspension?.front}</li>
                            <li><strong>Rear Suspension:</strong> {bike.specs.suspension?.rear}</li>
                            <li><strong>Features:</strong>
                                <ul>
                                {bike.specs.features?.map((feat, idx) => (
                                    <li key={idx}>{feat}</li>
                                ))}
                                </ul>
                            </li>
                            </>
                        ) : (
                            // moto usada
                            <>
                            <li><strong>Power:</strong> {bike.specs.power}</li>
                            <li><strong>Torque:</strong> {bike.specs.torque}</li>
                            <li><strong>Weight:</strong> {bike.specs.weight}</li>
                            <li><strong>Seat Height:</strong> {bike.specs.seatHeight}</li>
                            <li><strong>Miles:</strong> {bike.specs.miles}</li>
                            </>
                        )}
                        </ul>
                </div>
            </div>


        </>
    );
}

export default BikeDetails;
