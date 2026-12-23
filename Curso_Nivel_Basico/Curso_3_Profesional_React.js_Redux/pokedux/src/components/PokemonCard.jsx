import { Card } from 'antd'
const { Meta } = Card;

const PokemonCard = ()=>{
    return(
        <Card style={{ width: '100%' }} title="greninja" cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}>
          <Meta description="Greninja is a Water/Dark type Pokémon." />
        </Card>
    )
    
}

export default PokemonCard;