
import Luces from './Luces';
import './Semaforo.css';

function Semaforo() {
    
    return (
        <div>
            <div className='base'></div>
            <div className='semaforo'>
                <Luces/>
            </div>
        </div>
    )
}

export default Semaforo