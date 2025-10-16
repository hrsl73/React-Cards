
import './App.css'
import Card from './card.jsx'

function App() {
  const cardsData =[
    {
      name: "Iron Man",
      image: "https://upload.wikimedia.org/wikipedia/en/4/47/Iron_Man_%28circa_2018%29.png",
      description: "A genius billionaire in a metal suit.",
    },
    {
      name: "Spider-Man",
      image: "https://upload.wikimedia.org/wikipedia/en/2/21/Web_of_Spider-Man_Vol_1_129-1.png",
      description: "Friendly neighborhood hero.",
    },
    {
      name: "Captain America",
      image: "https://upload.wikimedia.org/wikipedia/en/b/bf/CaptainAmericaHughes.jpg",
      description: "The first Avenger with a strong sense of justice.",
    },
  ]
  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
      {cardsData.map((card, index) => (
        <Card
          key={index}
          name={card.name}
          image={card.image}
          description={card.description}
        />
      ))}
    </div>
  );
}

export default App
