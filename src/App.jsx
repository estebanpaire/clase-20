import React from 'react'
import ContactOptionWhatsapp from './ContactOptionWhatsapp.jsx'

export default function App() {
  return (
    <><div>
      
    </div><ContactOptionWhatsapp
      url_profile={'https://mdbcdn.b-cdn.net/img/new/avatars/2.webp'}
      imageStyle={{ width: '200px', height: '200px', objectFit: 'cover' }}
      name={'Jonh Smith'}
      last_message_time={'08:27'}
      last_message_content={"testing"}
      unread_messages={5}
      is_pinned={true}
      />
      <ContactOptionWhatsapp 
      url_profile={'https://template.canva.com/EAGn2SXyc0w/1/0/1600w-LaEk-i8ziMQ.jpg'}
      imageStyle={{ width: '200px', height: '200px', objectFit: 'cover' }}
      name={'Yolanda Nava'}
      last_message_time={'07:33'}
      last_message_content={"Buen dia"}
      unread_messages={1}
      is_pinned={true}      
      />
      <ContactOptionWhatsapp 
      url_profile={'https://imagenes.computerhoy.20minutos.es/files/image_640_360/uploads/imagenes/2022/11/28/68e6f26f438c4.jpeg'}
      imageStyle={{ width: '200px', height: '200px', objectFit: 'cover' }}
      name={'Prima Beatriz'}
      last_message_time={'14:50'}
      last_message_content={"Que haces, primo?"}
      unread_messages={4}
      is_pinned={false}    
      
      />
      
      <ContactOptionWhatsapp 
      url_profile={'https://content.clara.es/medio/2026/03/17/que-dice-tu-foto-de-perfil-de-whatsapp-foto-cuadrada-adjunto-superior-2_4955bc04_260317144616_1280x1280.webp'}
      imageStyle={{ width: '200px', height: '200px', objectFit: 'cover' }}
      name={'Laura'}
      last_message_time={'17:20'}
      last_message_content={"Necesito que me ayudes con la tarea"}
      unread_messages={2}
      is_pinned={false}     
      />
      <ContactOptionWhatsapp 
      url_profile={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAviC-2TTtHluv3YvVLfxjX2bCVtiuk2j5EJKdgDpd4PGGzXzDHMvc57Za&s=10'}
      imageStyle={{ width: '200px', height: '200px', objectFit: 'cover' }}
      name={'Hermana'}
      last_message_time={'21:00'}
      last_message_content={"Hola, ¿cómo estás?"}
      unread_messages={1}
      is_pinned={false}     
      />

      </>

  )
}


