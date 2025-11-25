import React, { useState, useEffect } from 'react';
import './ProductList.css'
import CartItem from './CartItem';
import BikeDetails from "./BikeDetails";
import { addItem, removeItem, updateQuantity } from './CartSlice'
import { useDispatch, useSelector } from 'react-redux';

function ProductList({ onHomeClick }) {
    const [showCart, setShowCart] = useState(false);
    const [showMotos, setShowMotos] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedBike, setSelectedBike] = useState(null);
    const [addedToCart, setAddedToCart] = useState([]);
    const [showBikeDetails, setShowBikeDetails] = useState(null); // Estado para pagina de detalhes da moto
    const dispatch = useDispatch();
    const cartItems=useSelector(state => state.cart.items);
    const totalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }



    const motoArray = [
        {
            category: "Honda",
            motos: [
                {
                    name: "GL 1800 Gold Wing",
                    image: "https://www.honda.pt/content/dam/central/motorcycles/colour-picker/touring/goldwing/gl1800_dct_2025/nh-a86m_matte_ballistic_black_metallic/25YM_GL1800_Gold%20Wing_50th%20Anniversary_DCT_NHA86_Black%20Ballistic%20Metallic_Rh-Side.png/_jcr_content/renditions/c2_r.png",
                    description: "A GL1800 Gold Wing é a moto para as suas viagens",
                    cost: "$30500",
                    specs: {
                        displacement: "1.833 cc",  
                        engineType: "6 cilindros opostos, 24 válvulas, SOHC, liquid‑cooled",  
                        maxPower: "93 kW @ 5.500 rpm", 
                        maxTorque: "170 Nm @ 4.500 rpm", 
                        seatHeight: "745 mm",
                        curbWeight: "373 kg", 
                        fuelCapacity: "21 L",
                        brakes: {
                        front: "Discos 320 mm + pinças 6-pistão hidráulicas", 
                        rear: "Disco 316 mm ventilado com 3-pistão",
                        },
                        suspension: {
                        front: "Double wishbone, curso 110 mm", 
                        rear: "Pro-Link, pré-carga ajustável, curso 105 mm", 
                        },
                        features: [
                        "Ecrã TFT 7″", 
                        "Bluetooth áudio, Apple CarPlay / Android Auto", 
                        "Modos de condução: Tour, Sport, Econ, Rain", 
                        "Chave inteligente (Smart Key)",  
                        "Assistente de arranque em subida (Hill Start Assist)", 
                        "Cruise control", 
                        "Controlo de pressão dos pneus",
                        "Bancos aquecidos, punhos aquecidos",   
                        "Marcha‑atrás (na versão DCT)",
                        ]
                    }
                },
                {
                    name: "CBR1000RR‑R Fireblade",
                    image: "https://www.honda.pt/content/dam/central/motorcycles/colour-picker/supersports/cbr1000rr-r/cbr1000rr-r_sp_2024/r-380_grandprixred/24YM_CBR1000RR-R_FIREBLADE_Studio_GRAND_PRIX_RED_SP_RHS.png/jcr:content/renditions/m_r.png",
                    description: "A CBR1000RR‑R Fireblade nasceu para correr",
                    cost: "$23475",
                    specs: {
                    displacement: "999 cc",  
                    engineType: "4 cilindros em linha, DOHC, refrigerado a água" ,
                    maxPower: "160 kW (≈ 217 cv) @ 14.500 rpm", 
                    maxTorque: "113 Nm @ 12.500 rpm",
                    transmission: "6 velocidades, cadeia 16T/44T" ,
                    brakes: {
                        front: "2 discos de 330 mm com pinças Brembo Stylema R" , 
                        rear: "disco de 220 mm com pinça Brembo" 
                    },
                    suspension: {
                        front: "Forquilha Öhlins NPX Smart-EC 43 mm, ajustável" ,
                        rear: "Amortecedor Pro-Link Öhlins TTX36 S‑EC3.0"
                    },
                    seatHeight: "830 mm (32.7 in)" ,
                    curbWeight: "445 lb ≈ 202 kg" ,
                    fuelCapacity: "4.4 galões (≈ 16,7 L)",
                    features: [
                        "Ecrã TFT 7″", 
                        "Bluetooth áudio, Apple CarPlay / Android Auto", 
                        "Modos de condução: Tour, Sport, Econ, Rain", 
                        "Chave inteligente (Smart Key)",  
                        "Assistente de arranque em subida (Hill Start Assist)", 
                        "Cruise control", 
                        "Controlo de pressão dos pneus",
                        "Bancos aquecidos, punhos aquecidos",   
                        "Marcha‑atrás (na versão DCT)",
                        ]
                    }
                },
                {
                    name: "CRF1100L Africa Twin",
                    image: "https://www.honda.pt/content/dam/central/motorcycles/colour-picker/adventure/crf1100l_at/crf1100l_at_stnd_2025/nh-a86m_matte_ballistic_black_metallic/25YM_CRF1100_AfricaTwin_L1_MT_Studio_MatBallisticBlackMe_NH-A86_RHS.png/_jcr_content/renditions/c2_r.png",
                    description: "A CRF1100L Africa Twin é a moto para as suas aventuras",
                    cost: "$15625",
                    specs: {
                    displacement: "1.084 cc", 
                    engineType: "Twin paralelo, 8 válvulas, 270°, SOHC, liquid‑cooled" , 
                    maxPower: "75 kW @ 7.500 rpm (~101 CV)" , 
                    maxTorque: "112 Nm @ 5.500 rpm" ,
                    transmission: "6 velocidades, manual ou DCT (dual‑clutch)", 
                    seatHeight: "850 / 870 mm (opção baixa: 825‑845 mm)" ,
                    groundClearance: "250 mm" ,
                    curbWeight: "231 kg (manual) / 242 kg (DCT)" ,
                    fuelCapacity: "18.8 L" ,
                    brakes: {
                        front: "Discos hidráulicos duplos 310 mm, pinças 4 pistões" ,
                        rear: "Disco 256 mm, 2-pistão"
                    },
                    suspension: {
                        front: "Forquilha Showa 45 mm (com ajustes)",
                        rear: "Pro-Link + amortecedor gas-charged, pré-carga ajustável" 
                    },
                    features: [
                        "IMU de 6 eixos", 
                        "Modos de condução (Urban, Tour, Gravel, Off-road, User)", 
                        "ABS com modo off-road", 
                        "Cruise control", 
                        "Bluetooth / Apple CarPlay", 
                        "Tanque grande para aventura"
                    ]
                    }
                },
                {
                    name: "CB650R",
                    image: "https://www.honda.pt/content/dam/central/motorcycles/colour-picker/street/cb650r/cb650r_stnd_ec_2024/r-381c_candy_chromosphere_red/24YM_CB650R_Studio_CANDY_CHROMOSPHERE_RED_E-clutch_RHS.png/_jcr_content/renditions/c2_r.png",
                    description: "A CB650R é onde se encontra a pura magia dos quatro cilindros.",
                    cost: "$9475",
                    specs: {
                    displacement: "649 cc", 
                    engineType: "4 cilindros em linha, DOHC, 16 válvulas", 
                    maxPower: "70 kW / 12.000 rpm (~95 CV)", 
                    maxTorque: "63 Nm @ 9.500 rpm",
                    transmission: "6 velocidades, E‑Clutch (embreagem electrónica)",
                    seatHeight: "810 mm",
                    curbWeight: "202.5 kg" , 
                    fuelCapacity: "15.4 L",
                    brakes: {
                        front: "Dual discos 310 mm, pinças radiais 4-pistão",
                        rear: "Disco 240 mm"
                    },
                    suspension: {
                        front: "Forquilha Showa 41 mm SFF-BP",
                        rear: "Monoshock com pré-carga ajustável"
                    },
                    frame: "Quadro de aço tipo diamante"
                    }
                },
                {
                    name: "CMX1100 Rebel",
                    image: "https://www.honda.pt/content/dam/central/motorcycles/colour-picker/street/cmx1100_rebel/cmx1100_rebel_mt_2026/nh-c08m_matte_beta_silver_metallic/26YM_CMX1100_DCT_NH-C08M_MatBetaSliverMetalllic_RHS.png/jcr:content/renditions/m_r.png",
                    description: "A CMX1100 Rebel foi construída para o levar até lá num estilo único street cruising.",
                    cost: "$11300",
                    specs: {
                    displacement: "1.084 cc" ,
                    engineType: "Twin paralelo, 8‑válvulas, SOHC, 270°, liquid‑cooled" ,
                    maxPower: "64 kW @ 7.000 rpm" , 
                    maxTorque: "98 Nm @ 4.750 rpm" ,
                    seatHeight: "700 mm" ,
                    curbWeight: "223 kg (MT) / 233 kg (DCT)" ,
                    fuelCapacity: "13.6 L" ,
                    brakes: {
                        front: "Disco 330 mm com pinça radial 4 pistões",
                        rear: "Disco 256 mm" 
                    },
                    suspension: {
                        front: "Garfo 43 mm ajustável (pré-carga)" ,
                        rear: "Amortecedores duplos ajustáveis" 
                    },
                    features: [
                        "Controle de binário Honda (Honda Selectable Torque Control)",
                        "Wheelie Control",
                        "Modos de condução (Standard, Sport, Rain, User 1, User 2)",
                        "Painel TFT 5″",
                        "Cruise Control"
                    ]
                    }
                }
                ]

        }, 
        {category: "Yamaha",
            motos: [
               {
                    name: "R9",
                    image: "https://cdn2.yamaha-motor.eu/prod/product-assets/2025/YZF900R9/2025-Yamaha-YZF900R9-EU-Icon_Blue-360-Degrees-001-03_Mobile.jpg",
                    description: "A R9 é um produto da presença da Yamaha em competições ao mais alto nível",
                    cost: "$18600",
                    specs: {
                        displacement: "890 cc",
                        engineType: "Inline 4, DOHC, 4 válvulas por cilindro, liquid-cooled",
                        maxPower: "123 kW @ 10.000 rpm",
                        maxTorque: "98 Nm @ 8.500 rpm",
                        seatHeight: "825 mm",
                        curbWeight: "210 kg",
                        fuelCapacity: "17 L",
                        brakes: {
                            front: "Disco duplo 320 mm com pinça radial 4 pistões",
                            rear: "Disco 220 mm"
                        },
                        suspension: {
                            front: "Garfo telescópico invertido 43 mm",
                            rear: "Monoamortecedor ajustável"
                        },
                        features: [
                            "Controle de tração",
                            "Modos de condução (Sport, Standard, Rain)",
                            "Painel LCD",
                            "ABS",
                            "Quickshifter"
                        ]
                    }
                },
                {
                    name: "Tenere 700",
                    image: "https://as.sobrenet.pt/s/image/tsr/brandm/product/1920x1280/ifj3hcwjejkee3cfifhj154lfi2.jpg",
                    description: "A Tenere 700 é a moto de aventura para trilhos e estrada",
                    cost: "$10500",
                    specs: {
                        displacement: "689 cc",
                        engineType: "Parallel-twin, DOHC, 4 válvulas por cilindro, liquid-cooled",
                        maxPower: "54 kW @ 9.000 rpm",
                        maxTorque: "68 Nm @ 6.500 rpm",
                        seatHeight: "875 mm",
                        curbWeight: "205 kg",
                        fuelCapacity: "16 L",
                        brakes: {
                            front: "Disco duplo 282 mm com pinça de 4 pistões",
                            rear: "Disco 245 mm"
                        },
                        suspension: {
                            front: "Garfo telescópico invertido 43 mm",
                            rear: "Monoamortecedor ajustável"
                        },
                        features: [
                            "ABS desconectável",
                            "Controle de tração",
                            "Painel LCD",
                            "Modos de condução"
                        ]
                    }
                },
                {
                    name: "XSR700",
                    image: "https://cdn2.yamaha-motor.eu/prod/product-assets/2024/XS700/2024-Yamaha-XS700-EU-Historic_White-360-Degrees-001-03_Mobile.jpg",
                    description: "A XSR700 combina estilo retrô com performance moderna",
                    cost: "$9500",
                    specs: {
                        displacement: "689 cc",
                        engineType: "Parallel-twin, DOHC, 4 válvulas por cilindro, liquid-cooled",
                        maxPower: "55 kW @ 8.750 rpm",
                        maxTorque: "68 Nm @ 6.500 rpm",
                        seatHeight: "835 mm",
                        curbWeight: "186 kg",
                        fuelCapacity: "14 L",
                        brakes: {
                            front: "Disco duplo 282 mm com pinça de 4 pistões",
                            rear: "Disco 245 mm"
                        },
                        suspension: {
                            front: "Garfo telescópico invertido 41 mm",
                            rear: "Monoamortecedor ajustável"
                        },
                        features: [
                            "ABS",
                            "Painel LCD",
                            "Controle de tração",
                            "Modos de condução"
                        ]
                    }
                },
                {
                    name: "YZ250F",
                    image: "https://cdn2.yamaha-motor.eu/prod/product-assets/2025/YZ250FSV/2025-Yamaha-YZ250FSV-EU-Monster_Black-360-Degrees-001-03_Mobile.jpg",
                    description: "A YZ250F é a moto de motocross competitiva",
                    cost: "$8500",
                    specs: {
                        displacement: "250 cc",
                        engineType: "Single-cylinder, DOHC, liquid-cooled",
                        maxPower: "29 kW @ 13.500 rpm",
                        maxTorque: "27 Nm @ 12.500 rpm",
                        seatHeight: "960 mm",
                        curbWeight: "106 kg",
                        fuelCapacity: "7.0 L",
                        brakes: {
                            front: "Disco 270 mm",
                            rear: "Disco 245 mm"
                        },
                        suspension: {
                            front: "Garfo telescópico invertido 48 mm",
                            rear: "Monoamortecedor ajustável"
                        },
                        features: [
                            "Modos de potência",
                            "Suspensão ajustável",
                            "Painel digital",
                            "Lightweight frame"
                        ]
                    }
                },
                {
                    name: "MT-09",
                    image: "https://www.yamaha-motor.eu/content/dam/yme/pt/35kw-models/2024-Yamaha-MT09DX-EU-Icon_Performance-360-Degrees-001-03.jpg",
                    description: "A MT-09 é a naked com agressividade e performance",
                    cost: "$11000",
                    specs: {
                        displacement: "889 cc",
                        engineType: "Inline 3, DOHC, liquid-cooled",
                        maxPower: "88 kW @ 10.000 rpm",
                        maxTorque: "93 Nm @ 7.000 rpm",
                        seatHeight: "820 mm",
                        curbWeight: "193 kg",
                        fuelCapacity: "14 L",
                        brakes: {
                            front: "Disco duplo 298 mm com pinça radial 4 pistões",
                            rear: "Disco 245 mm"
                        },
                        suspension: {
                            front: "Garfo telescópico invertido 41 mm",
                            rear: "Monoamortecedor ajustável"
                        },
                        features: [
                            "ABS",
                            "Controle de tração",
                            "Modos de condução",
                            "Painel TFT",
                            "Quickshifter"
                        ]
                    }
                },
                {
                    name: "Tracer 9",
                    image: "https://cdn2.yamaha-motor.eu/prod/product-assets/2025/MT09ATRS/2025-Yamaha-MT09ATRS-EU-Redline-360-Degrees-001-03_Mobile.jpg",
                    description: "A Tracer 9 é a touring esportiva da Yamaha",
                    cost: "$12.500",
                    specs: {
                        displacement: "889 cc",
                        engineType: "Inline 3, DOHC, liquid-cooled",
                        maxPower: "88 kW @ 10.000 rpm",
                        maxTorque: "93 Nm @ 7.000 rpm",
                        seatHeight: "825 mm",
                        curbWeight: "193 kg",
                        fuelCapacity: "18 L",
                        brakes: {
                            front: "Disco duplo 298 mm com pinça radial 4 pistões",
                            rear: "Disco 245 mm"
                        },
                        suspension: {
                            front: "Garfo telescópico invertido 41 mm",
                            rear: "Monoamortecedor ajustável"
                        },
                        features: [
                            "ABS",
                            "Controle de tração",
                            "Modos de condução",
                            "Painel TFT",
                            "Quickshifter"
                        ]
                    }
                }
            ]

        },
        {category: "Used",
            motos: [
                {
                    name: "CFMoto 450MT",
                    image: "https://www.carfind.co.za/dealer/dealerstock/11265/8_ID241d00e4-f5ec-4fab-9c41-43bbca88d872_thumb.jpg",
                    description: "A 450MT é uma mota versátil. Faça offroad e onroad no melhor conforto.",
                    cost: "$4500",
                    specs: {
                        power: "40 hp",
                        torque: "42 Nm",
                        weight: "175 kg",
                        seatHeight: "820 mm",
                        miles: "13200 kms"
                    }
                },
                {
                    name: "R9",
                    image: "https://cdn2.yamaha-motor.eu/prod/product-assets/2025/YZF900R9/2025-Yamaha-YZF900R9-EU-Icon_Blue-360-Degrees-001-03_Mobile.jpg",
                    description: "A R9 é um produto da presença da Yamaha em competições ao mais alto nível",
                    cost: "$18600",
                    specs: {
                        power: "50 hp",
                        torque: "38 Nm",
                        weight: "108 kg",
                        seatHeight: "960 mm", 
                        miles: "15000 kms"
                    }
                },
            
                
            ]
        },
    ];
    const styleObj = {
        backgroundColor: '#b81717',
        color: '#fff!important',
        padding: '15px',
        display: 'flex',
        justifyContent: 'space-between',
        alignIems: 'center',
        fontSize: '20px',
    }
    const styleObjUl = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '1100px',
    }
    const styleA = {
        color: 'white',
        fontSize: '30px',
        textDecoration: 'none',
    }

    const handleHomeClick = (e) => {
        e.preventDefault();
        onHomeClick();
    };

    const handleAddToCart = (product) => {
        dispatch(addItem(product));
        setAddedToCart((prevState)=> ({
            ...prevState,
            [product.name]: true,
        }));
    }

    const handleMotosClick = (e) => {
        e.preventDefault();
        setShowMotos(!showMotos);
    };

    const handleBikeClick = (bike) => { 
        setSelectedBike(bike);
    }
    const handleCartClick = (e) => {
        e.preventDefault();
        setShowCart(true); // Set showCart to true when cart icon is clicked
    };
    

    const handleScrollToCategory = (category) => {
    const section = document.getElementById(category.toLowerCase());
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

    const handleContinueShopping = (e) => {
        e.preventDefault();
        setShowCart(false);
    };

    const calculateTotalQuantity = () => {
        return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
    };

    if (selectedBike) {
        return (
            <BikeDetails 
                bike={selectedBike}
                onBack={() => setSelectedBike(null)}
            />
        );
    }
    return (
        <div>
            <div className="navbar" style={styleObj}>
                <div className="tag">
                    <div className="luxury">
                        <img src="https://img.freepik.com/premium-vector/print-mn-letter-logo-design-your-name-brand_1002859-255.jpg" alt="" />
                        <a href="/" onClick={(e) => handleHomeClick(e)}>
                            <div>
                                <h3 style={{ color: 'white' }}>MotoNomad</h3>
                            </div>
                        </a>
                    </div>

                </div>
                <div style={styleObjUl}>
                    <div className="dropdown">
                        <a href="#" onClick={(e) => { e.preventDefault(); handleMotosClick(e); }} style={styleA}>Motorcycles</a>
                        <div className="dropdown-content">
                            <a onClick={() => handleScrollToCategory('Honda')}>Honda </a>
                            <a onClick={() => handleScrollToCategory('Yamaha')}>Yamaha </a>
                            <a onClick={() => handleScrollToCategory('Used')}>Used </a>
                        </div>
                    </div>                    
                    <div> <a href="#" onClick={(e) => handleCartClick(e)} style={styleA}><h1 className='cart'><label className='cart_quantity_count' style={{zIndex:1,position:"fixed",fontSize:"1.5rem",cursor:"pointer"}}>{totalItems()}</label><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" id="IconChangeColor" height="68" width="68"><rect width="156" height="156" fill="none"></rect><circle cx="80" cy="216" r="12"></circle><circle cx="184" cy="216" r="12"></circle><path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8" fill="none" stroke="#faf9f9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" id="mainIconPathAttribute"></path></svg></h1></a></div>
                </div>
            </div>
            {!showCart ? (
                <div className="product-grid">
                    {motoArray.map((category, index)=> (
                        <div key={index} id={category.category.toLowerCase()}>
                            <h1>{category.category}</h1>
                            <div className='product-list'>
                                {category.motos.map((moto,motoIndex)=> (
                                    <div className='product-card' key={motoIndex} onClick={() => handleBikeClick(moto)} style={{cursor : "pointer"}}>
                                        <img className='product-image' src={moto.image} alt={moto.name}/>
                                        <div className='product-title'>{moto.name}</div>
                                        <div className='product-description'>{moto.description}</div>
                                        <div className='product-cost'>{moto.cost}</div>
                                        <button
                                            className ={`product-button ${addedToCart[moto.name] ? 'added-to-cart' : ''}`}
                                            onClick={() => handleAddToCart(moto)}
                                            disabled={!!addedToCart[moto.name]}
                                        >
                                            {addedToCart[moto.name] ? "Added to Cart" : "Add To Cart"}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                </div>
            ) : (
                <CartItem onContinueShopping={handleContinueShopping} />
            )}
        </div>
    );
}

export default ProductList;
