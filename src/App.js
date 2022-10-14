import { Menu } from './components/Menu';
import './css/main.css';
import { works } from './data/works';
import { skills } from './data/skills';
import hamburg from './image/icon-hamburger.svg';
import 'animate.css';
import 'eins-modal/dist/css/eins-modal.min.css'
import 'eins-modal';

const App=()=> {
  const osmany=require("./image/header-background.jpg");
  const engineer=require("./image/osmany.jpeg");
  const entrepreneur=require("./image/emprendedor.webp");
  const logoazul=require('./image/logoazul.png');
  const linkedin=require('./image/linkedin.png')
  const git=require('./image/gitcontact.png')
  const cv=require('./image/cv.png')
  // const waypoint = new Waypoint({
  //   element: document.getElementById('about'),
  //   handler: function(direction) {
  //     console.log('Scrolled to waypoint!')
  //   }
  // })
  const chageMenu=()=>{
    const header=document.getElementById('headermenu');
    const menu=document.getElementById('menu');
    const hero=document.getElementById('hero');
    //Mostrar y esconder el menu desde la hamburger
    header.classList.toggle('header__change');
    menu.classList.toggle('header__menucito');
    //Cambiar opacidad de Hero
    hero.classList.toggle('hero__change');
  }
  
  return (
    <div className='wrapper'>
      {/* Header */}
      <div className="header" id='headermenu'>
        <div className="container-lg header__container">
          <div className="header__logo">
            <img  src={logoazul} />
          </div>
          <div className='header__menu' id='menu'>
            <Menu  />
          </div>
          <div className='header__hamburger'>
            <img  src={hamburg} alt="menu hamburger" onClick={()=>chageMenu()}/>
          </div>
        </div>
      </div>

      <main className='principal'>
        
      {/* Hero */}
      
      <header id="header" className="hero">
        <div className="container-lg">
            <div className="row hero__row">
                <div className="col-lg-6">
                    <div className="hero__text-container">
                        <h1 className="hero__h1-large" id='hero'>Software Developer UX <strong className='hero__strong'>apps</strong>  Backend <strong className='hero__strong'>&</strong> Frontend</h1>
                        <a className="btn-solid-lg page-scroll" href="#about">Discover</a>
                        <a className="btn-outline-lg page-scroll" href="#contact"><i className="fas fa-user"></i>Contact Me</a>
                    </div> 
                </div> 
            </div> 
        </div> 
    </header> 

      {/* About me */}
      <section id='about' className='about container-lg ' data-matching-link="#about-link">
        {/* <div className='about__title'>
          <h1>About me</h1>
        </div> */}
        <div className='about__title-top'>
          <div className='about__toptitle'></div>
            <h1 className='container'>About me</h1>
          <div className='about__bottomtitle'></div>
        </div>
          <div className="row  about__row">
              {/* Osmany ingeniero */}
              <div className='col-6 about__col'>
                <h4 className='about__title'>The Engineer</h4>
                <div className='about__img'>
          
                 <div className='contenedor'>
                    <div className='about__flex'>
                      <img src={engineer} className='image'/>
                    </div>
                      <div className='contenedor_info'>
                          <p className='info'>Hi, I am Osmany, my fiends call me Oz.
                          Since my graduation at the university "CUJAE" I worked for 10 years in the telecommunications company ETECSA
                          in the mobile telephony sector. There I went through several positions until I became a specialist in
                           Core Network. Giving solutions to some of the company's problems, I found my passion for programming and
                           from that moment on I study every day to improve my my skills.
                          </p>
                        </div>
                  </div>
          
                </div>
              </div>
              {/* Osmany emprendedor  */}
              <div className='col-6 about__col about__col1'>
                <h4 className='about__title'>The Entrepreneur</h4>
                <div className="about__img">
                  <div className="contenedor">
                      <div className='about__flex'>
                      <img src={entrepreneur} className='image'/>
                      </div>
                      <div className='contenedor_info'>
                        <p className='info info1'>My other great passion is dancing. Dancing I feel free and I can get rid of the stress of the day.
                                Parallel to the university I received training to teach traditional Cuban dances. From that moment on I worked
                                 as a teacher teaching foreigners visiting Cuba. After 10 years I created my own school under the name Salsa en Casa with more than 20 teachers.
                                  We have been very successful and have taught many people from all over the world.
                        </p>
                      </div>
                  </div>
                </div>
              </div>
          </div>
      </section>
      {/* <div className='principal__back'></div> */}
      {/* My skills */}
      <section id='skills' className='skills principal__back'>
        <div className='principal__back-dark'>
          <div className='container-lg '>
            <div className='row skills__row  '>
              <div className='col-5 skills__col'>
                {/* Explicacion de las habilidades  */}
                <div className='skills__title'>
                  <div className='skills__title-top'>
                    <div className='skills__toptitle'></div>
                      <h1 className='container-lg'>My skills</h1>
                    <div className='skills__bottomtitle'></div>
                  </div>
                  <div className='skills__container-info '>
                    <div className='skills__info '>
                      <p>All the programming languages and tools I have learned by myself, with tutorials,
                         videos and then with Udemy. My current strength is in Javascript, Html, CSS and MySql. I frequently use React and to complement mobile applications, I use React Native. I've incorporated Typescript for good typing and Git for version control.
                         As a Freelancer I work as Fullstack but I would like to specialize in Front end and learn
                          many useful tools to speed up and improve my projects.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Muestra de los iconos  */}
              <div className=' col-7 skills__col '> 
                <div className='skills__container margen row skills__row-flex '>
                    {/* <div className='contenedor'> */}
                    {
                      skills.map(skill=>{
                          return(
        
                                <div className="skills__images" key={skill.id}>
                                  <img src={skill.image} className="card-img-top skills__img" alt="ejemplo" />
                                  <div className="card-body skills__body">
                                    <p className="card-text skills__text">{skill.name}</p>
                                    <div className='row'>
                                      
                                        <div className='skills__rateback'></div>
                                        
                                        <div className={
                                          skill.rate==="3"?'skills__rate':
                                          skill.rate==="4"?'skills__rate4':
                                          'skills__rate5'}>

                                        </div>
                                     
                                      
                                        <p className="skills__text-left">{skill.rate}</p>
                                      
                                    </div>
                                  </div>
                                </div>
        
                          )
                        })
                      }
                </div>
              </div>
            </div>
           
           
          </div>
        </div>
      </section>
      {/* My works */}
      <section id='works' className='works container-lg '>
        <div className="works__container ">
          {/* <div className='works__title'>
            <h1>My Works</h1>
          </div> */}
          <div className='works__title-top'>
            <div className='works__toptitle'></div>
              <h1 className='container-lg'>My works</h1>
            <div className='works__bottomtitle'></div>
          </div>
          <div className="row works__row ">  
          {/* <div><a data-modal-id="pw-portafolio"><img src="./img/pagina-web-portafolio2022.png" alt="" /></a></div> */}
            {
              works.map(work=>{
                return(
                    <div className="card works__cards" key={work.id}>
                      {/* <a data-modal-id={work.id}> */}
                      <a data-modal-id={work.id} >
                        <img src={work.image} className="card-img-top works__img" alt="ejemplo" />
                        {/* <div className="card-body">
                          <p className="card-text">{work.title}</p>
                        </div> */}
                      </a>

                        <div id={work.id} className="eins-modal" data-options="openTransition: expandIn; openDuration: 200;">
                          <div className="eins-modal-content complement">
                              <div className="pw-content"> 
                                  <div className="eins-modal-close"></div>   
                                  <div className="eins-modal-preview"><img src={work.image}  alt="" />
                                  </div>
                                  <div className="eins-modal-text">
                                      <p>{work.title}</p>
                                      <p>Aqui es donde pondre la descripcion de la aplicacion. </p>
                                      <div className="eins-modal-text-2">
                                          <span>Link:</span> <a href="https://clinicaneuropanama.com/"target="_blank">{work.address}</a>
                                      </div>
                                      <div className="eins-modal-text-3">
                                          <span>Technologies used:</span> 
                                          <div className="eins-modal-tec">
                                            {
                                              work.tecnologias.map(item=>{
                                                return(
                                                  <div key={item.id}>
                                                    <img src={item} alt="" />
                                                    </div>
                                                )
                                              })
                                            }
                                              
                                              {/* <img src="/img/css-icon.png" alt="" />                                             */}
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                        </div>
                    </div>
                )
              })
            }
          </div>
         

        </div>
      </section>
      {/* Aqui va la inforamacion de contacto */}
      <section className='contact' id='contact'>
        <div className="container-lg">
          <div className='contact__title-top'>
            <div className='works__toptitle'></div>
              <h1 className='container-lg '>My contacts</h1>
            <div className='works__bottomtitle'></div>
          </div>
          <div className='contact__info'>
            <div className='contact__redes'>
              <ul className='contact__list'>
                
                <li><a href='https://www.linkedin.com/in/osmany-machado-vald%C3%A9s-ab125b206/'>
                  <img src={linkedin} className='contact__img'/></a></li>
                <li><a href='https://github.com/oz-osmany'>
                  <div className='contact__fondo'></div>
                  <img src={git} className='contact__img contact__git'/>
                </a>
                </li>
                <li><a href='https://drive.google.com/file/d/1hd_pY6HRQjwWF2WeZgYM6FPv39nRjx38/view?usp=sharing'>
                  <img src={cv} className='contact__img'/>
                  </a></li>
                
              </ul>
            </div>
            <div className='contact__form'>
              {/* El numero al final del http es mi correo codificado */}
              <form className="form"action="https://formsubmit.co/c312390735e5237b4d69ef8648149f8c" method="POST">
                <div className='contact__interior'>
                  <div className='contact__form_int'><input type="text" name="name" placeholder='Maria' required /></div>
                  <div className='contact__form_int'><input type="email" name="email" placeholder='nombre@hotmail.com' required/></div>
                  <div className='contact__form_int'><textarea rows="8"  /></div>
                  <div className='contact__form_int'><input type="submit" value="Enviar"/></div>
                  <input type="hidden" name="_next" value="http://localhost:3000"/>
                  <input type="hidden" name="_captcha" value="false"/>
                </div>
              </form>
            </div>
            
          </div>
        </div>
      </section>
      </main>
      
      
    </div>
  );
}

export default App;
