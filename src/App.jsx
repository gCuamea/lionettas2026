import { useMemo, useState } from 'react'
import menuHeader from './assets/menu-header.png'
import lionettasLogo from './assets/lionettas-logo.png'
import pizzaAlGosto from './assets/pizzas/al gosto.png'
import pizzaClasica from './assets/pizzas/clasica.png'
import ensaladaCapresse from './assets/pizzas/ensalada capresse.png'
import ensaladaLionetta from './assets/pizzas/ensalada lionetta.png'
import pizzaFunghi from './assets/pizzas/funghi.png'
import pizzaIlFormaggio from './assets/pizzas/il formaggio.png'
import pizzaLionettas from './assets/pizzas/lionettas.png'
import pizzaSorrento from './assets/pizzas/sorrento.png'
import pizzaTresCarnes from './assets/pizzas/tres carnes.png'
import pizzaTropical from './assets/pizzas/tropical.png'

// Replace this with the restaurant's WhatsApp number in international format, digits only.
const WHATSAPP_NUMBER = '+523324835530'

const slug = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll(' ', '-')

const menuGroups = [
  {
    title: 'Especialidades de la casa',
    items: [
      ['Miel Salada', 289, 'Queso, piña, chistorra, albahaca fresca y jamón serrano.'],
      ['Capricciosa', 289, 'Queso, queso de cabra, nuez caramelizada y jamón serrano.'],
      ['Sorrento', 289, 'Queso, arúgula, jitomate cherry, queso parmesano, jamón serrano y reducción de vinagre balsámico.', pizzaSorrento],
      ['Lionetta', 289, 'Queso, manzana verde, queso gorgonzola, carne molida, chile serrano y nuez caramelizada.', pizzaLionettas],
    ],
  },
  {
    title: 'Delicias frescas',
    items: [
      ['Funghi', 239, 'Queso, champiñón, portobello, aceite de trufa blanca y tomillo fresco.', pizzaFunghi],
      ['Capresse', 239, 'Queso, queso mozzarella fresco, tomate, albahaca fresca y pesto.'],
      ['3 carnes', 239, 'Queso, pepperoni, jamón ahumado y carne molida.', pizzaTresCarnes],
      ['Campechana', 239, 'Queso, cebolla morada y blanca, chistorra, carne molida y chile serrano.'],
    ],
  },
  {
    title: 'Para los amantes del queso',
    items: [
      ['Il Formaggio', 239, 'Fusión de queso de la casa, queso mozzarella fresco, queso de cabra, láminas de parmesano y rallado de queso gorgonzola.', pizzaIlFormaggio],
      ['Alfredo', 239, 'Base de salsa alfredo hecha en casa, champiñones, jamón ahumado y queso parmesano.'],
    ],
  },
  {
    title: 'Clásicas del horno',
    items: [
      ['Básica', 199, 'Fusión de quesos de la casa, base de todas las pizzas.'],
      ['Clásica', 199, 'Queso y pepperoni.', pizzaClasica],
      ['Tropical', 199, 'Queso, jamón ahumado y piña.', pizzaTropical],
      ['Margarita', 199, 'Queso, tomate, albahaca fresca y orégano.'],
    ],
  },
  {
    title: 'Ensaladas',
    items: [
      ['Mediterránea', 120, 'Lechuga italiana, jitomate cherry, arúgula y queso de cabra.'],
      ['Verde', 120, 'Lechuga italiana, manzana verde, queso de cabra y espinaca.'],
      ['Lionetta', 139, 'Lechuga italiana, arándanos, aderezo de queso gorgonzola y nuez caramelizada.', ensaladaLionetta],
      ['Capresse', 150, 'Tomate, queso mozzarella fresco, albahaca fresca y pesto.', ensaladaCapresse],
    ],
  },
  {
    title: 'Bebidas',
    items: [
      ['Coca-Cola', 35, '355 ml.'],
      ['Coca-Cola sin azúcar', 35, '355 ml.'],
      ['Té helado', 25, '500 ml.'],
      ['Agua mineral de sabor', 25, '355 ml.'],
    ],
  },
].map(group => ({ ...group, items: group.items.map(([name, price, description, image]) => ({ name, price, description, image, id: `${slug(group.title)}-${slug(name)}` })) }))

const formatPrice = price => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(price)

function PizzaBuilder({ selectedIngredients, toggleIngredient, addCustomPizza }) {
  const ingredients = ['Albahaca fresca', 'Tomillo fresco', 'Arúgula', 'Espinaca', 'Cebolla blanca', 'Cebolla morada', 'Champiñón', 'Chile serrano', 'Portobello', 'Manzana verde', 'Piña', 'Tomate', 'Jitomate cherry', 'Pepperoni', 'Jamón ahumado', 'Chistorra', 'Carne molida', 'Pesto', 'Salsa alfredo', 'Aceite de oliva', 'Nuez caramelizada', 'Arándanos', 'Queso de cabra', 'Queso gorgonzola', 'Queso mozzarella fresco', 'Queso parmesano']
  return <section className="builder" aria-labelledby="builder-title">
    <div className="builder-intro"><div className="builder-photo-frame"><img className="builder-photo" src={pizzaAlGosto} alt="Pizza armada al gusto" /></div><p className="eyebrow">Hecha a tu manera</p><h3 id="builder-title">Arma tu pizza<br />/ calzone</h3><p>Elige entre 2 y 3 ingredientes.</p><strong>$239</strong></div>
    <div className="builder-options">
      <div className="builder-status"><span>{selectedIngredients.length} de 3 ingredientes</span><small>Selecciona mínimo 2</small></div>
      <div className="ingredient-grid">{ingredients.map(ingredient => <button key={ingredient} className={`ingredient ${selectedIngredients.includes(ingredient) ? 'is-selected' : ''}`} onClick={() => toggleIngredient(ingredient)} aria-pressed={selectedIngredients.includes(ingredient)}>{ingredient}<span>{selectedIngredients.includes(ingredient) ? '✓' : '+'}</span></button>)}</div>
      <button className="button builder-add" onClick={addCustomPizza} disabled={selectedIngredients.length < 2}>Agregar al carrito <span>+</span></button>
    </div>
  </section>
}

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedIngredients, setSelectedIngredients] = useState([])

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  const addToCart = item => {
    setCart(current => {
      const existing = current.find(cartItem => cartItem.id === item.id)
      return existing
        ? current.map(cartItem => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)
        : [...current, { ...item, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const toggleIngredient = ingredient => {
    setSelectedIngredients(current => {
      if (current.includes(ingredient)) return current.filter(item => item !== ingredient)
      return current.length < 3 ? [...current, ingredient] : current
    })
  }

  const addCustomPizza = () => {
    if (selectedIngredients.length < 2) return
    const ingredients = [...selectedIngredients].sort()
    addToCart({ id: `custom-${ingredients.join('-').toLowerCase().replaceAll(' ', '-')}`, name: 'Arma tu pizza / calzone', price: 239, description: ingredients.join(', ') })
    setSelectedIngredients([])
  }

  const updateQuantity = (id, change) => setCart(current => current.flatMap(item => {
    if (item.id !== id) return [item]
    const quantity = item.quantity + change
    return quantity > 0 ? [{ ...item, quantity }] : []
  }))

  const whatsappLink = useMemo(() => {
    const lines = cart.map(item => `• ${item.quantity}x ${item.name} — ${formatPrice(item.price * item.quantity)}`)
    const text = ['Hola, me gustaría ordenar lo siguiente:', '', ...lines, '', `Total: ${formatPrice(subtotal)}`].join('\n')
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
  }, [cart, subtotal])

  const checkout = () => {
    if (!WHATSAPP_NUMBER) {
      window.alert('Agrega el número de WhatsApp en WHATSAPP_NUMBER dentro de src/App.jsx para enviar el pedido.')
      return
    }
    window.open(whatsappLink, '_blank', 'noopener,noreferrer')
  }

  return <>
    <header className="site-header" id="inicio">
      <nav className="nav" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label="Lionetta's inicio"><img src={menuHeader} alt="MENU Lionetta's" /></a>
        <a className="nav-link" href="#menu">Ver menú <span>↓</span></a>
      </nav>
    </header>
    <section className="hero">
      <img className="hero-logo" src={lionettasLogo} alt="Lionetta's" />
      <div className="hero-content">
        <p className="eyebrow">Pizzas, calzones & ensaladas</p>
        <h1>Hecho lento.<br /><i>Disfrutado rápido.</i></h1>
        <p className="hero-copy">Masa de leudado lento, ingredientes que nos encantan y una fusión de quesos especial de la casa.</p>
        <a className="button button-dark" href="#menu">Ordena para recoger <span>→</span></a>
      </div>
      <div className="pizza-doodle" aria-hidden="true">◒</div>
      <p className="hero-note">Masa fermentada de 12 a 14 horas<br />Pizzas de 35 cm · Calzones de 32 cm</p>
    </section>

    <div className="menu-masthead" aria-label="MENU Lionetta's">
      <img src={menuHeader} alt="MENU Lionetta's" />
    </div>

    <main id="menu" className="menu-wrap">
      <div className="menu-heading">
        <p className="eyebrow">Nuestro menú</p>
        <h2>Una mesa servida<br />con <i>mucho</i> cariño.</h2>
        <p>Cada pizza incluye 2 oz de aderezo preparado en casa a escoger.</p>
      </div>
      <section className="builder builder-before" aria-hidden="true">
        <div className="builder-intro"><p className="eyebrow">Hecha a tu manera</p><h3 id="builder-title">Arma tu pizza<br />/ calzone</h3><p>Elige entre 2 y 3 ingredientes.</p><strong>$239</strong></div>
        <div className="builder-options">
          <div className="builder-status"><span>{selectedIngredients.length} de 3 ingredientes</span><small>Selecciona mínimo 2</small></div>
          <div className="ingredient-grid">
            {['Albahaca fresca', 'Tomillo fresco', 'Arúgula', 'Espinaca', 'Cebolla blanca', 'Cebolla morada', 'Champiñón', 'Chile serrano', 'Portobello', 'Manzana verde', 'Piña', 'Tomate', 'Jitomate cherry', 'Pepperoni', 'Jamón ahumado', 'Chistorra', 'Carne molida', 'Pesto', 'Salsa alfredo', 'Aceite de oliva', 'Nuez caramelizada', 'Arándanos', 'Queso de cabra', 'Queso gorgonzola', 'Queso mozzarella fresco', 'Queso parmesano'].map(ingredient => <button key={ingredient} className={`ingredient ${selectedIngredients.includes(ingredient) ? 'is-selected' : ''}`} onClick={() => toggleIngredient(ingredient)} aria-pressed={selectedIngredients.includes(ingredient)}>{ingredient}<span>{selectedIngredients.includes(ingredient) ? '✓' : '+'}</span></button>)}
          </div>
          <button className="button builder-add" onClick={addCustomPizza} disabled={selectedIngredients.length < 2}>Agregar al carrito <span>+</span></button>
        </div>
      </section>
      {menuGroups.map(group => <div className="menu-group" key={group.title}>{group.title === 'Ensaladas' && <PizzaBuilder selectedIngredients={selectedIngredients} toggleIngredient={toggleIngredient} addCustomPizza={addCustomPizza} />}<section className="menu-section">
        <h3>{group.title}</h3>
        {group.title === 'Ensaladas' && <p className="salad-note">*Frescas y al momento para experimentar nuevos sabores</p>}
        <div className="card-grid">
          {group.items.map(item => <article className="menu-card" key={item.id}>
            {item.image
              ? <img className="menu-photo" src={item.image} alt={item.name} />
              : <div className="photo-placeholder" aria-label={`Espacio para foto de ${item.name}`}>
                <span>Foto del platillo</span><b>+</b>
              </div>}
            <div className="card-content">
              <div className="card-title"><h4>{item.name}</h4><strong>{formatPrice(item.price)}</strong></div>
              <p>{item.description}</p>
              <button className="add-button" onClick={() => addToCart(item)}>Agregar al carrito <span>+</span></button>
            </div>
          </article>)}
        </div>
        {group.title === 'Ensaladas' && <p className="salad-footnote">*Todas las ensaladas se sirven acompañadas de la vinagreta de la casa Lionetta</p>}
      </section></div>)}
    </main>

    <footer className="site-footer">
      <p className="footer-phone">Teléfono: <a href="tel:+523336291088">33 36 29 10 88</a></p>
      <p className="footer-delivery">Encuéntranos también en: <span className="uber-eats">Uber <b>Eats</b></span> <span className="rappi">Rappi</span></p>
      <div className="footer-socials" aria-label="Redes sociales de Lionetta's">
        <span className="social-icon instagram" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" /><circle cx="12" cy="12" r="4.1" /><circle cx="17.4" cy="6.7" r="1" className="icon-fill" /></svg></span>
        <span className="social-icon tiktok" aria-label="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.6 3v11.05a3.55 3.55 0 1 1-2.7-3.45V7.9a7.1 7.1 0 1 0 5.4 6.9V9.45a6.3 6.3 0 0 0 3.7 1.2V7.8A3.5 3.5 0 0 1 17.5 4h-2.9Z" /></svg></span>
        <span className="social-icon facebook" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.65 21v-8h2.75l.42-3.12h-3.17V7.9c0-.9.27-1.52 1.62-1.52H17V3.6c-.3-.04-1.3-.12-2.48-.12-2.45 0-4.13 1.43-4.13 4.05v2.35H7.62V13h2.77v8h3.26Z" /></svg></span>
        <strong>@lionettas_</strong>
      </div>
      <p className="footer-tagline">Ama molto, mangia bene</p>
    </footer>

    <aside className={`cart ${isCartOpen ? 'is-open' : ''}`} aria-label="Carrito de pedido">
      <button className="cart-toggle" onClick={() => setIsCartOpen(open => !open)} aria-expanded={isCartOpen}>
        <span className="bag">▱</span><span>Tu pedido</span><b>{itemCount}</b>
      </button>
      {isCartOpen && <div className="cart-panel">
        <div className="cart-header"><h3>Tu pedido</h3><button onClick={() => setIsCartOpen(false)} aria-label="Cerrar carrito">×</button></div>
        {cart.length === 0 ? <p className="empty">Aún no has agregado nada. <br />El antojo te está esperando.</p> : <>
          <div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}>
            <div><h4>{item.name}</h4>{item.description && <small>{item.description}</small>}<p>{formatPrice(item.price * item.quantity)}</p></div>
            <div className="quantity"><button onClick={() => updateQuantity(item.id, -1)} aria-label={`Quitar ${item.name}`}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)} aria-label={`Agregar ${item.name}`}>+</button></div>
          </div>)}</div>
          <div className="cart-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
          <button className="button checkout" onClick={checkout}>Ordenar para recoger <span>↗</span></button>
        </>}
      </div>}
    </aside>
  </>
}

export default App
