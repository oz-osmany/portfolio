import React from 'react';
import ReactDOM from 'react-dom';
import Modal from 'react-modal';
import { useDataStore, useUiStore} from '../hooks';
// import {  } from '../hooks/useUiStore';


const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
  },
};

// Make sure to bind modal to your appElement (https://reactcommunity.org/react-modal/accessibility/)
Modal.setAppElement('#root');

export const ModalComponent =({valor})=> {
  
   
  
  let subtitle;
  // const [modalIsOpen, setIsOpen] = React.useState(valor);
  const { isDateModalOpen, closeDateModal } = useUiStore();
  const {deleteD}=useDataStore();
  
  const onCloseModal = () => {
    deleteD();
    closeDateModal();
}

  return (
    <div>
      <Modal
        isOpen={ isDateModalOpen }
        onRequestClose={ onCloseModal }
        style={ customStyles }
        className="modal"
        overlayClassName="modal-fondo"
        closeTimeoutMS={ 200 }
    >
        <div className="">             
                  {
                    valor.map(item=>{
                      return(
                        <div className="modal__container" key={item.id}>
                            <div className="modal__img">
                              <img src={item.image}  alt="" />
                            </div>
                            {/* <div className="modal__title"> */}
                                <div className="modal__title">
                                  <p>{item.title}</p>
                                  <p className='modal__description'>{item.description} </p>
                                </div>
                                <div className="">
                                  <span>Link:</span>
                                  <a href={item.address} target="_blank">{item.address}</a>
                                </div>
                                <div className="">
                                  <span>Technologies used:</span>
                                  <div className='modal__tecno'>
                                    {
                                      item.tecnologias.map(tec=>{
                                        return(
                                          <div className='modal__tecno_img' key={tec.id}>
                                            <img src={tec} alt="" />
                                            </div>
                                        )
                                      })
                                    }
                                
                                  </div>
                                </div>
                            {/* </div> */}
                        </div>
                      )
                    })
                  }
                  
              
          </div>
      </Modal>
    </div>
  );
}