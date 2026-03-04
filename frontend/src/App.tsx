import './App.css'

const bandNames = 
[
  {name: 'Dire Straits', members: "Mark Knopfler, John Illsley, David Knopfler, Pick Withers", formed: 1977},
  {name: 'The Police', members: "Sting, Andy Summers, Stewart Copeland", formed: 1977},
  {name: 'The Smiths', members: "Morrissey, Johnny Marr, Andy Rourke, Mike Joyce", formed: 1982},
  {name: 'The Cure', members: "Robert Smith, Simon Gallup, Roger O'Donnell, Jason Cooper", formed: 1976}
];

function Welcome(){
  return <h1>Criminally Underrated Bands</h1>;
}

function Band({name, members, formed}: {name: string, members: string, formed: number}) {


  return (
    <>
      <img />
      <h2>Name: {name}</h2>
      <h3>OG Members: {members}</h3>
      <h3>Formed: {formed}</h3>
    </>
  );
}

function BandList(){
  return(
    <>
      {
        bandNames.map((singleBand) => (
        <Band {...singleBand} />
      ))
      }
    </>
  );
}

function App() {
  return (
    <>
      <Welcome />
      <BandList />
    </>
  );
}

export default App;
