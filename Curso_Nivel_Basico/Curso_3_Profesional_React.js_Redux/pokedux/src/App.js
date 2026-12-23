import { Col } from 'antd';
import './App.css';
import Searcher from './components/Searcher';
import PokemonList from './components/PokemonList';

function App() {
  return (
    <div className="App">Pokedux
      <Col span={12} offset={6}>
        <Searcher />
      </Col>
      <Col >
        <PokemonList />
      </Col>

    </div>
  );
}

export default App;
