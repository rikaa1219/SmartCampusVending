
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  OrbitControls,
  RoundedBox,
  Text,
  Image as DreiImage,
} from '@react-three/drei'
import type { Group } from 'three'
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
    position: [-0.88, 1.15, 0.85],
  },
  {
    id: 2,
    name: 'Fruit Juice',
    price: 40,
    color: '#ef7954',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500',
    position: [0, 1.15, 0.85],
  },
  {
    id: 3,
    name: 'Fresh Fruits',
    price: 50,
    color: '#83bd72',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500',
    position: [0.88, 1.15, 0.85],
  },
  {
    id: 4,
    name: 'Healthy Biscuits',
    price: 30,
    color: '#c99b70',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',
    position: [-0.88, -0.12, 0.85],
  },
  {
    id: 5,
    name: 'Mineral Water',
    price: 20,
    color: '#70bce9',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500',
    position: [0, -0.12, 0.85],
  },
  {
    id: 6,
    name: 'Fruit Cup',
    price: 45,
    color: '#e98ba7',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500',
    position: [0.88, -0.12, 0.85],
  },
]

const hygieneProducts: Product[] = [
  {
    id: 1,
    name: 'Sanitary Pads',
    price: 35,
    color: '#e9a5c5',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=500',
    position: [-0.88, 1.15, 0.85],
  },
  {
    id: 2,
    name: 'First Aid Kit',
    price: 80,
    color: '#e56b6f',
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=500',
    position: [0, 1.15, 0.85],
  },
  {
    id: 3,
    name: 'Bandages',
    price: 25,
    color: '#d7b68a',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500',
    position: [0.88, 1.15, 0.85],
  },
  {
    id: 4,
    name: 'Antiseptic Wipes',
    price: 30,
    color: '#8fc9bc',
    image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=500',
    position: [-0.88, -0.12, 0.85],
  },
  {
    id: 5,
    name: 'Hand Sanitizer',
    price: 40,
    color: '#70bce9',
    image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=500',
    position: [0, -0.12, 0.85],
  },
  {
    id: 6,
    name: 'Face Masks',
    price: 20,
    color: '#a5b8dc',
    image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=500',
    position: [0.88, -0.12, 0.85],
  },
]

/* Animates the selected product image towards the collection tray. */
function ProductSlot({
  product,
  onSelect,
  isDispensing,
  isDispensed,
  onComplete,
}: {
  product: Product
  onSelect: (id: number) => void
  isDispensing: boolean
  isDispensed: boolean
  onComplete: () => void
}) {
  const imageRef = useRef<Group>(null)
  const elapsed = useRef(0)
  const completed = useRef(false)

  useFrame((_, delta) => {
    if (!imageRef.current) return

    if (isDispensing && !completed.current) {
      elapsed.current += delta

      const duration = 1.5
      const progress = Math.min(elapsed.current / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      const targetY = -2.0 - product.position[1]

      imageRef.current.position.y =
        0.16 + (targetY - 0.16) * eased

      imageRef.current.position.z =
        0.045 + 0.12 * eased

      if (progress >= 1) {
        completed.current = true
        onComplete()
      }
    }
  })

  return (
    <group
      position={product.position}
      onClick={(event) => {
        event.stopPropagation()
        if (!isDispensed) onSelect(product.id)
      }}
    >
      <RoundedBox args={[0.79, 0.99, 0.07]} radius={0.045}>
        <meshStandardMaterial color="#f8faf7" roughness={0.45} />
      </RoundedBox>

      {!isDispensed && (
        <group ref={imageRef} position={[0, 0.16, 0.045]}>
          <DreiImage
            url={product.image}
            scale={[0.69, 0.55]}
          />
        </group>
      )}

      <Text
        position={[0, -0.27, 0.055]}
        fontSize={0.073}
        color="#19372c"
        anchorX="center"
        anchorY="middle"
        maxWidth={0.73}
        textAlign="center"
      >
        {product.name}
      </Text>

      <Text
        position={[0, -0.405, 0.055]}
        fontSize={0.09}
        color="#16865c"
        anchorX="center"
        anchorY="middle"
      >
        {`₹${product.price}`}
      </Text>
    </group>
  )
}

function Machine({
  onSelect,
  products,
  dispensingId,
  dispensedId,
  onDispenseComplete,
}: {
  onSelect: (id: number) => void
  products: Product[]
  dispensingId: number | null
  dispensedId: number | null
  onDispenseComplete: () => void
}) {
  return (
    <group>
      <RoundedBox args={[4.1, 5.3, 1.35]} radius={0.13} smoothness={5}>
        <meshStandardMaterial
          color="#29483d"
          metalness={0.65}
          roughness={0.28}
        />
      </RoundedBox>

      <RoundedBox
        args={[3.05, 3.95, 0.12]}
        radius={0.07}
        position={[-0.35, 0.35, 0.7]}
      >
        <meshStandardMaterial
          color="#10251e"
          metalness={0.5}
          roughness={0.25}
        />
      </RoundedBox>

      <mesh position={[-0.35, 0.35, 0.78]}>
        <boxGeometry args={[2.92, 3.82, 0.035]} />
        <meshPhysicalMaterial
          color="#d9f5e8"
          transparent
          opacity={0.10}
          roughness={0.08}
          metalness={0.1}
          transmission={0.25}
        />
      </mesh>

      {[0.57, -0.7].map((y) => (
        <mesh key={`led-${y}`} position={[-0.35, y + 0.05, 0.82]}>
          <boxGeometry args={[2.85, 0.025, 0.035]} />
          <meshBasicMaterial color="#b9f4d3" />
        </mesh>
      ))}

      {[0.5, -0.75].map((y) => (
        <RoundedBox
          key={y}
          args={[2.9, 0.075, 0.3]}
          radius={0.025}
          position={[-0.35, y, 0.78]}
        >
          <meshStandardMaterial
            color="#c2d3c9"
            metalness={0.85}
            roughness={0.22}
          />
        </RoundedBox>
      ))}

      {products.map((product) => (
        <ProductSlot
          key={product.id}
          product={product}
          onSelect={onSelect}
          isDispensing={dispensingId === product.id}
          isDispensed={dispensedId === product.id}
          onComplete={onDispenseComplete}
        />
      ))}

      <RoundedBox
        args={[0.65, 2.7, 0.15]}
        radius={0.06}
        position={[1.48, 0.35, 0.77]}
      >
        <meshStandardMaterial
          color="#172d26"
          metalness={0.5}
          roughness={0.3}
        />
      </RoundedBox>

      <mesh position={[1.48, 1.15, 0.87]}>
        <boxGeometry args={[0.48, 0.4, 0.04]} />
        <meshBasicMaterial color="#9ee8bd" />
      </mesh>

      <Text
        position={[1.48, 1.15, 0.9]}
        fontSize={0.09}
        color="#123b2b"
        anchorX="center"
      >
        READY
      </Text>

      <Text
        position={[1.48, 0.65, 0.88]}
        fontSize={0.12}
        color="#d9f7e7"
        anchorX="center"
      >
        SELECT
      </Text>

      {[-0.3, -0.55, -0.8].map((y, i) => (
        <mesh key={i} position={[1.48, y, 0.88]}>
          <cylinderGeometry args={[0.055, 0.055, 0.035, 24]} />
          <meshStandardMaterial
            color={i === 0 ? '#8be5b5' : '#d3ded7'}
            metalness={0.5}
          />
        </mesh>
      ))}

      <Text
        position={[1.48, -1.08, 0.88]}
        fontSize={0.09}
        color="#9ee8bd"
        anchorX="center"
      >
        TAP TO PAY
      </Text>

      <RoundedBox
        args={[3.05, 0.55, 0.22]}
        radius={0.05}
        position={[-0.35, -2.12, 0.79]}
      >
        <meshStandardMaterial
          color="#12271f"
          metalness={0.65}
          roughness={0.3}
        />
      </RoundedBox>

      <Text
        position={[-0.35, -2.12, 0.91]}
        fontSize={0.15}
        color="#a9edc6"
        anchorX="center"
      >
        COLLECTION TRAY
      </Text>

      <Text
        position={[-0.35, 2.42, 0.7]}
        fontSize={0.22}
        color="#d7f5e3"
        anchorX="center"
      >
        SMART CAMPUS
      </Text>

      {Array.from({ length: 7 }).map((_, i) => (
        <mesh
          key={i}
          position={[-1.15 + i * 0.25, -2.55, 0.7]}
        >
          <boxGeometry args={[0.13, 0.025, 0.025]} />
          <meshStandardMaterial color="#91a99b" />
        </mesh>
      ))}
    </group>
  )
}

export default function App() {
  const [selected, setSelected] = useState<number | null>(null)
  const [machineType, setMachineType] = useState<
    'home' | 'food' | 'hygiene'
  >('home')
  const [paid, setPaid] = useState(false)
  const [dispensing, setDispensing] = useState(false)
  const [dispensedId, setDispensedId] = useState<number | null>(null)

  const activeProducts =
    machineType === 'hygiene' ? hygieneProducts : foodProducts

  const product = activeProducts.find(
    (item) => item.id === selected
  )

  function reset() {
    setSelected(null)
    setPaid(false)
    setDispensing(false)
    setDispensedId(null)
  }

  function chooseMachine(type: 'food' | 'hygiene') {
    reset()
    setMachineType(type)
  }

  function completeDispensing() {
    setDispensedId(selected)
    setDispensing(false)
  }

  if (machineType === 'home') {
    return (
      <main className="app">
        <header className="topbar">
          <div className="brand-area">
            <span className="logo">SC</span>
            <span className="brand">SmartCampus</span>
          </div>

          <span className="status">● SYSTEM ONLINE</span>
        </header>

        {/* NEW HOMEPAGE HERO */}
        <section className="hero">
          <p className="eyebrow">
            SWIGGY FOOD FOR THOUGHT 2.0 · STUDENT INNOVATION
          </p>

          <h1>
            Cravings? Essentials?
            <br />
            <span>We've got you.</span>
          </h1>

          <p className="description">
            Your campus, made smarter. Discover convenient access to
            fresh food and everyday essentials through interactive
            smart vending stations.
          </p>

          <a className="hero-cta" href="#stations">
            Explore Stations <span>→</span>
          </a>

          <p className="hero-caption">
            SMARTER CAMPUS LIVING STARTS HERE.
          </p>
        </section>

        {/* VENDING STATIONS */}
        <section className="machine-section" id="stations">
          <div className="station-intro">
            <div>
              <p className="eyebrow">SELECT YOUR STATION</p>
              <h2>Choose a vending machine</h2>
            </div>

            <span className="available">2 STATIONS ONLINE</span>
          </div>

          <div className="machine-layout home-layout">
            <div className="selection-panel station-card">
              <p className="eyebrow">MACHINE 01</p>
              <h2>Healthy Food Station</h2>

              <p className="panel-description">
                Fresh sandwiches, fruits, juices and healthy snacks.
              </p>

              <div className="station-image-wrap">
                <img
                  className="station-image"
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
                  alt="Fresh fruits and healthy food"
                />

                <span className="image-label">
                  FRESH FOOD • 6 PRODUCTS
                </span>
              </div>

              <button
                className="pay-button"
                onClick={() => chooseMachine('food')}
              >
                Open Food Vending Machine →
              </button>
            </div>

            <div className="selection-panel station-card">
              <p className="eyebrow">MACHINE 02</p>
              <h2>Hygiene Essentials Station</h2>

              <p className="panel-description">
                Sanitary pads, bandages, first-aid kits and personal care items.
              </p>

              <div className="station-image-wrap">
                <img
                  className="station-image"
                  src="https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=800"
                  alt="First aid and hygiene supplies"
                />

                <span className="image-label">
                  PERSONAL CARE • 6 PRODUCTS
                </span>
              </div>

              <button
                className="pay-button"
                onClick={() => chooseMachine('hygiene')}
              >
                Open Hygiene Vending Machine →
              </button>
            </div>
          </div>
        </section>

        {/* NEW FEATURES SECTION */}
        <section className="features-section">
          <p className="eyebrow">WHY SMARTCAMPUS?</p>

          <h2>A smarter way to meet everyday needs.</h2>

          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🥪</span>
              <h3>Fresh Food</h3>
              <p>
                Quick access to fresh snacks, fruits and refreshing drinks.
              </p>
            </div>

            <div className="feature-card">
              <span className="feature-icon">💚</span>
              <h3>Everyday Essentials</h3>
              <p>
                Hygiene and first-aid essentials when students need them.
              </p>
            </div>

            <div className="feature-card">
              <span className="feature-icon">⚡</span>
              <h3>Simple Experience</h3>
              <p>
                Explore products, select items and experience simulated checkout.
              </p>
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
        <div className="brand-area">
          <span className="logo">SC</span>
          <span className="brand">SmartCampus</span>
        </div>

        <span className="status">● SYSTEM ONLINE</span>
      </header>

      <section className="hero machine-hero">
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
            <Canvas
              camera={{ position: [5, 3.2, 9], fov: 37 }}
              dpr={[1, 2]}
            >
              <color attach="background" args={['#e7eee5']} />

              <ambientLight intensity={1.5} />
              <directionalLight position={[5, 8, 5]} intensity={2.2} />

              <pointLight
                position={[-3, 3, 4]}
                intensity={1.5}
                color="#d4ffdf"
              />

              <pointLight
                position={[3, -1, 4]}
                intensity={0.8}
                color="#ffffff"
              />

              <Machine
                products={activeProducts}
                onSelect={(id) => {
                  if (dispensing) return
                  setSelected(id)
                  setPaid(false)
                  setDispensedId(null)
                }}
                dispensingId={dispensing ? selected : null}
                dispensedId={dispensedId}
                onDispenseComplete={completeDispensing}
              />

              <OrbitControls
                enablePan={false}
                minDistance={7}
                maxDistance={12}
                minPolarAngle={Math.PI / 3.5}
                maxPolarAngle={Math.PI / 1.8}
                target={[0, 0, 0]}
              />
            </Canvas>

            <p className="hint">
              DRAG TO ROTATE • CLICK A PRODUCT TO SELECT
            </p>
          </div>

          <aside className="selection-panel purchase-panel">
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

                {dispensing ? (
                  <div className="success">
                    <span className="success-icon">↓</span>
                    <h3>Dispensing product...</h3>
                    <p>
                      Please wait while your product moves to the collection tray.
                    </p>
                  </div>
                ) : paid && dispensedId === selected ? (
                  <div className="success">
                    <span className="success-icon">✓</span>
                    <h3>Product dispensed successfully!</h3>
                    <p>
                      Your product is ready in the collection tray.
                    </p>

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
                      onClick={() => {
                        setPaid(true)
                        setDispensing(true)
                      }}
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
