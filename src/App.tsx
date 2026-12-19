
import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  RoundedBox,
  Text,
  Image as DreiImage,
} from '@react-three/drei'
import './App.css'

type Product = {
  id: number
  name: string
  price: number
  color: string
  image: string
  position: [number, number, number]
}

const foodProducts: Product[] = [
  {
    id: 1,
    name: 'Fresh Sandwich',
    price: 60,
    color: '#f4c66a',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500',
    position: [-0.9, 1.15, 0.75],
  },
  {
    id: 2,
    name: 'Fruit Juice',
    price: 40,
    color: '#ef7954',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500',
    position: [0, 1.15, 0.75],
  },
  {
    id: 3,
    name: 'Fresh Fruits',
    price: 50,
    color: '#83bd72',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500',
    position: [0.9, 1.15, 0.75],
  },
  {
    id: 4,
    name: 'Healthy Biscuits',
    price: 30,
    color: '#c99b70',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',
    position: [-0.9, -0.05, 0.75],
  },
  {
    id: 5,
    name: 'Mineral Water',
    price: 20,
    color: '#70bce9',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500',
    position: [0, -0.05, 0.75],
  },
  {
    id: 6,
    name: 'Fruit Cup',
    price: 45,
    color: '#e98ba7',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500',
    position: [0.9, -0.05, 0.75],
  },
]

const hygieneProducts: Product[] = [
  {
    id: 1,
    name: 'Sanitary Pads',
    price: 35,
    color: '#e9a5c5',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=500',
    position: [-0.9, 1.15, 0.75],
  },
  {
    id: 2,
    name: 'First Aid Kit',
    price: 80,
    color: '#e56b6f',
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=500',
    position: [0, 1.15, 0.75],
  },
  {
    id: 3,
    name: 'Bandages',
    price: 25,
    color: '#d7b68a',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500',
    position: [0.9, 1.15, 0.75],
  },
  {
    id: 4,
    name: 'Antiseptic Wipes',
    price: 30,
    color: '#8fc9bc',
    image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=500',
    position: [-0.9, -0.05, 0.75],
  },
  {
    id: 5,
    name: 'Hand Sanitizer',
    price: 40,
    color: '#70bce9',
    image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=500',
    position: [0, -0.05, 0.75],
  },
  {
    id: 6,
    name: 'Face Masks',
    price: 20,
    color: '#a5b8dc',
    image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=500',
    position: [0.9, -0.05, 0.75],
  },
]

function Machine({
  onSelect,
  products,
}: {
  onSelect: (id: number) => void
  products: Product[]
}) {
  return (
    <group>
      {/* Main vending machine body */}
      <RoundedBox args={[3.7, 5.3, 1.3]} radius={0.12}>
        <meshStandardMaterial
          color="#172a42"
          metalness={0.5}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Glass front */}
      <mesh position={[0, 0.35, 0.67]}>
        <boxGeometry args={[2.9, 3.75, 0.05]} />
        <meshPhysicalMaterial
          color="#9bd9ed"
          transparent
          opacity={0.12}
          roughness={0.1}
        />
      </mesh>

      {/* Metal shelves */}
      {[0.55, -0.65].map((y) => (
        <mesh key={y} position={[0, y, 0.53]}>
          <boxGeometry args={[2.9, 0.07, 0.2]} />
          <meshStandardMaterial
            color="#b7c6d2"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Real product photographs and labels */}
      {products.map((product) => (
        <group
          key={product.id}
          position={[product.position[0], product.position[1], 0.85]}
          onClick={(event) => {
            event.stopPropagation()
            onSelect(product.id)
          }}
        >
          {/* White product display backing */}
          <RoundedBox
            args={[0.78, 0.95, 0.08]}
            radius={0.05}
            position={[0, 0, 0]}
          >
            <meshStandardMaterial
              color="#f4f6f8"
              roughness={0.4}
            />
          </RoundedBox>

          {/* Product image */}
          <DreiImage
            url={product.image}
            position={[0, 0.13, 0.055]}
            scale={[0.68, 0.55]}
            transparent
          />

          {/* Product number and name */}
          <Text
            position={[0, -0.27, 0.07]}
            fontSize={0.075}
            color="#172a42"
            anchorX="center"
            anchorY="middle"
            maxWidth={0.75}
            textAlign="center"
          >
            {`0${product.id} ${product.name}`}
          </Text>

          {/* Product price */}
          <Text
            position={[0, -0.39, 0.07]}
            fontSize={0.09}
            color="#168b69"
            anchorX="center"
            anchorY="middle"
          >
            {`₹${product.price}`}
          </Text>
        </group>
      ))}

      {/* Collection tray */}
      <mesh position={[0, -2.05, 0.73]}>
        <boxGeometry args={[2.8, 0.55, 0.18]} />
        <meshStandardMaterial color="#071525" />
      </mesh>

      <Text
        position={[0, -2.05, 0.84]}
        fontSize={0.16}
        color="#8be5cf"
        anchorX="center"
      >
        COLLECTION TRAY
      </Text>

      {/* Payment panel */}
      <mesh position={[2.1, 0.2, 0.45]}>
        <boxGeometry args={[0.35, 2.7, 0.35]} />
        <meshStandardMaterial color="#294b68" />
      </mesh>

      <Text
        position={[2.1, 1.4, 0.65]}
        fontSize={0.13}
        color="white"
      >
        PAY
      </Text>
    </group>
  )
}

export default function App() {
  const [selected, setSelected] = useState<number | null>(null)
  const [machineType, setMachineType] = useState<
    'home' | 'food' | 'hygiene'
  >('home')
  const [paid, setPaid] = useState(false)

  const activeProducts =
    machineType === 'hygiene' ? hygieneProducts : foodProducts

  const product = activeProducts.find(
    (item) => item.id === selected
  )

  function reset() {
    setSelected(null)
    setPaid(false)
  }

  function chooseMachine(type: 'food' | 'hygiene') {
    reset()
    setMachineType(type)
  }

  if (machineType === 'home') {
    return (
      <main className="app">
        <header className="topbar">
          <div>
            <span className="logo">SC</span>
            <span className="brand">SmartCampus</span>
          </div>
          <span className="status">● SYSTEM ONLINE</span>
        </header>

        <section className="hero">
          <p className="eyebrow">SMART CAMPUS VENDING</p>
          <h1>
            What would you like <span>today?</span>
          </h1>
          <p className="description">
            Choose a vending station to explore available products.
          </p>
        </section>

        <section className="machine-section">
          <div className="machine-layout">
            <div className="selection-panel">
              <p className="eyebrow">MACHINE 01</p>
              <h2>Healthy Food Station</h2>
              <p className="panel-description">
                Fresh sandwiches, fruits, juices and healthy snacks.
              </p>

              <img
                className="station-image"
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=700"
                alt="Fresh fruits and healthy food"
              />

              <button
                className="pay-button"
                onClick={() => chooseMachine('food')}
              >
                Explore Healthy Food →
              </button>
            </div>

            <div className="selection-panel">
              <p className="eyebrow">MACHINE 02</p>
              <h2>Hygiene Essentials Station</h2>
              <p className="panel-description">
                Sanitary pads, bandages, first-aid kits and antiseptic wipes.
              </p>

              <img
                className="station-image"
                src="https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=700"
                alt="First aid and hygiene supplies"
              />

              <button
                className="pay-button"
                onClick={() => chooseMachine('hygiene')}
              >
                Explore Hygiene Essentials →
              </button>
            </div>
          </div>
        </section>

        <footer>
          SMART CAMPUS VENDING • STUDENT INNOVATION PROJECT
        </footer>
      </main>
    )
  }

  return (
    <main className="app">
      <header className="topbar">
        <div>
          <span className="logo">SC</span>
          <span className="brand">SmartCampus</span>
        </div>
        <span className="status">● SYSTEM ONLINE</span>
      </header>

      <section className="hero">
        <p className="eyebrow">
          SMART CAMPUS •{' '}
          {machineType === 'food' ? 'HEALTHY LIVING' : 'PERSONAL CARE'}
        </p>

        <h1>
          {machineType === 'food' ? (
            <>
              Healthy choices,
              <br />
              <span>anytime.</span>
            </>
          ) : (
            <>
              Everyday care,
              <br />
              <span>within reach.</span>
            </>
          )}
        </h1>

        <p className="description">
          Select a product from the interactive 3D vending machine.
        </p>
      </section>

      <section className="machine-section">
        <div className="machine-heading">
          <div>
            <p className="eyebrow">
              {machineType === 'food' ? 'MACHINE 01' : 'MACHINE 02'}
            </p>
            <h2>
              {machineType === 'food'
                ? 'Healthy Food Station'
                : 'Hygiene Essentials Station'}
            </h2>
          </div>

          <span className="available">
            ● {activeProducts.length} PRODUCTS AVAILABLE
          </span>
        </div>

        <button
          className="cancel-button back-button"
          onClick={() => {
            reset()
            setMachineType('home')
          }}
        >
          ← Back to Stations
        </button>

        <div className="machine-layout">
          <div className="machine-view">
            <Canvas camera={{ position: [5, 3.5, 8], fov: 38 }}>
              <ambientLight intensity={1.4} />
              <directionalLight position={[5, 8, 5]} intensity={2} />
              <pointLight position={[-4, 3, 4]} intensity={1} />

              <Machine
                products={activeProducts}
                onSelect={(id) => {
                  setSelected(id)
                  setPaid(false)
                }}
              />

              <OrbitControls
                enablePan={false}
                minDistance={6}
                maxDistance={12}
              />
            </Canvas>

            <p className="hint">
              DRAG TO ROTATE • CLICK A PRODUCT TO SELECT
            </p>
          </div>

          <aside className="selection-panel">
            <p className="eyebrow">YOUR SELECTION</p>

            {product ? (
              <>
                <img
                  className="product-image"
                  src={product.image}
                  alt={product.name}
                />

                <h2>{product.name}</h2>
                <p className="price">₹{product.price}</p>

                {paid ? (
                  <div className="success">
                    <span className="success-icon">✓</span>
                    <h3>Payment successful!</h3>
                    <p>Your product is ready for collection.</p>
                    <button onClick={reset}>
                      Buy another product
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="panel-description">
                      Product selected successfully. Continue to the demo payment.
                    </p>

                    <button
                      className="pay-button"
                      onClick={() => setPaid(true)}
                    >
                      Pay ₹{product.price}
                    </button>

                    <button
                      className="cancel-button"
                      onClick={reset}
                    >
                      Cancel selection
                    </button>
                  </>
                )}
              </>
            ) : (
              <div className="empty-selection">
                <div className="basket">🛒</div>
                <h3>No product selected</h3>
                <p>
                  Click any product in the 3D machine to begin.
                </p>
              </div>
            )}

            <div className="payment-note">
              <span>🔒</span>
              <p>Demo payment only. No real money is charged.</p>
            </div>
          </aside>
        </div>
      </section>

      <footer>
        SMART CAMPUS VENDING • STUDENT INNOVATION PROJECT
      </footer>
    </main>
  )
  
}
